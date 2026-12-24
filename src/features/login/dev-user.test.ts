import { describe, expect, it } from "@effect/vitest";
import { Effect } from "effect";
import { UpdateUserSchema } from "@/domain/user";
import { DEV_USER } from "@/shared/infrastructure/auth/sign-in/dev";
import { validateStandard } from "@/shared/testing/standard-schema";

describe("the dev user", () => {
  it.effect(
    "should save the dev user's name unchanged when the profile form submits it",
    () =>
      Effect.gen(function* () {
        const result = yield* validateStandard(UpdateUserSchema, {
          name: DEV_USER.name,
        });

        expect(result).toStrictEqual({ value: { name: DEV_USER.name } });
      })
  );
});
