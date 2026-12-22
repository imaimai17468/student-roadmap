import { Effect, Predicate } from "effect";

const isPending = <A>(value: A | Promise<A>): value is Promise<A> =>
  Predicate.isPromise(value);

/**
 * `value` as an Effect, waiting for it where a contract lets an answer come
 * back either as the value or as a Promise of it.
 */
export const settle = <A>(value: A | Promise<A>): Effect.Effect<A> => {
  if (isPending(value)) {
    return Effect.promise(() => value);
  }
  return Effect.succeed(value);
};
