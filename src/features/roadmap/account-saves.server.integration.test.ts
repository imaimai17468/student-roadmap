// @vitest-environment node

import { expect, layer } from "@effect/vitest";
import { DateTime, Effect, Layer, Option } from "effect";
import { insertUser } from "@/data/user/testing/users";
import { LocalBindings } from "@/shared/testing/local-bindings";
import { ReaderSaves } from "./account-saves.server.ts";

const AT = DateTime.makeUnsafe("2026-12-24T00:00:00.000Z");

layer(Layer.mergeAll(LocalBindings.layer, ReaderSaves.layer), {
  timeout: 30_000,
})("ReaderSaves against a local D1", (it) => {
  it.effect("should find nothing when the reader has saved nothing", () =>
    Effect.gen(function* () {
      const { within } = yield* LocalBindings;
      const saves = yield* ReaderSaves;

      expect(yield* within(saves.find("absent-reader"))).toStrictEqual(
        Option.none()
      );
    })
  );

  it.effect(
    "should change the entries a patch names, take away the ones it empties, and leave the rest and other readers' rows as they were",
    () =>
      Effect.gen(function* () {
        const { within } = yield* LocalBindings;
        const saves = yield* ReaderSaves;
        yield* within(insertUser("reader-1"));
        yield* within(insertUser("reader-2"));
        const first = yield* within(
          saves.patch(
            "reader-1",
            {
              progress: '{"a":"done","b":"doing","gone":null}',
              readLater: '{"a":1}',
            },
            AT
          )
        );
        yield* within(
          saves.patch(
            "reader-2",
            { progress: '{"z":"done"}', readLater: "{}" },
            AT
          )
        );

        const second = yield* within(
          saves.patch(
            "reader-1",
            { progress: '{"b":null,"c":"doing"}', readLater: '{"b":2}' },
            AT
          )
        );
        const found = yield* within(
          Effect.all([saves.find("reader-1"), saves.find("reader-2")])
        );

        const after = Option.some({
          progress: '{"a":"done","c":"doing"}',
          readLater: '{"a":1,"b":2}',
        });

        expect([first, second, ...found]).toStrictEqual([
          Option.some({
            progress: '{"a":"done","b":"doing"}',
            readLater: '{"a":1}',
          }),
          after,
          after,
          Option.some({ progress: '{"z":"done"}', readLater: "{}" }),
        ]);
      })
  );
});
