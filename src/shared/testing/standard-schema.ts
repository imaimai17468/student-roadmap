import type { StandardSchemaV1 } from "@standard-schema/spec";
import { Effect } from "effect";
import { settle } from "@/shared/lib/settled";

/**
 * Validates `input` through the schema's Standard Schema view, the way
 * react-hook-form's resolver and a Void action's `withValidator` read it.
 * The contract lets `validate` answer with the result or with a Promise of it.
 */
export const validateStandard = <Schema extends StandardSchemaV1>(
  schema: Schema,
  input: Parameters<Schema["~standard"]["validate"]>[0]
): Effect.Effect<
  StandardSchemaV1.Result<StandardSchemaV1.InferOutput<Schema>>
> => Effect.suspend(() => settle(schema["~standard"].validate(input)));
