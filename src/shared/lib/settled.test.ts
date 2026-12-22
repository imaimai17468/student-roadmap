import { describe, expect, it, vi } from "@effect/vitest";
import { Effect } from "effect";
import { settle } from "./settled.ts";

describe(settle, () => {
  it.effect("should hand back the value when it is not a promise", () =>
    Effect.gen(function* () {
      const value = yield* settle("ready");

      expect(value).toBe("ready");
    })
  );

  it.effect("should wait for the value when it is a promise", () =>
    Effect.gen(function* () {
      const later = vi.fn<() => Promise<string>>().mockResolvedValue("later");

      const value = yield* settle(later());

      expect(value).toBe("later");
    })
  );
});
