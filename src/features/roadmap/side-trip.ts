import { Array, Option, pipe } from "effect";
import type { BreadcrumbBox, BreadcrumbPlaces } from "./breadcrumb.ts";
import { pathOf } from "./search-result.ts";

/** A lesson a side trip can show, and where it belongs. */
export interface SideTripStory {
  readonly id: string;
  /** The names of the steps down to the lesson, the widest first. */
  readonly path: readonly string[];
}

type Stories = Array.NonEmptyReadonlyArray<SideTripStory>;

/** The lessons `ids` as a side trip draws from them, each placed by its first box on the map. */
export const sideTripStoriesOf = (
  ids: Array.NonEmptyReadonlyArray<string>,
  boxesById: ReadonlyMap<
    string,
    readonly Pick<BreadcrumbBox, "key" | "node">[]
  >,
  places: BreadcrumbPlaces
): Stories =>
  pipe(
    ids,
    Array.map((id) => ({
      id,
      path: (boxesById.get(id) ?? [])
        .slice(0, 1)
        .flatMap(({ key, node }) => pathOf(key, node.title, places)),
    }))
  );

/**
 * How near `story` is to `last`: how many steps from the widest down they
 * share, and nearer than any other where it is the same lesson.
 */
const nearnessTo = (last: SideTripStory, story: SideTripStory): number => {
  if (story.id === last.id) {
    return Number.POSITIVE_INFINITY;
  }
  return Array.takeWhile(story.path, (step, depth) => step === last.path[depth])
    .length;
};

/** The stories among `rest` that belong furthest from `last`. */
const furthestFrom = (
  last: SideTripStory,
  rest: readonly SideTripStory[]
): readonly SideTripStory[] =>
  rest.filter((story) =>
    rest.every((other) => nearnessTo(last, story) <= nearnessTo(last, other))
  );

/**
 * The stories among `rest` in the category that holds more than half of them,
 * none where no category does. Left for later, such a category would have to
 * follow itself more often.
 */
const crowdedIn = (rest: readonly SideTripStory[]): readonly SideTripStory[] =>
  rest.filter(
    ({ path: [category] }) =>
      rest.filter((other) => other.path[0] === category).length * 2 >
      rest.length
  );

/** The stories among `rest` that may follow `last`. */
const followersOf = (
  last: SideTripStory,
  rest: readonly SideTripStory[]
): readonly SideTripStory[] => {
  const crowded = crowdedIn(rest);
  const far = furthestFrom(last, rest);
  const farCrowded = far.filter((story) => crowded.includes(story));
  return Array.match(farCrowded, {
    onEmpty: () => far,
    onNonEmpty: (found) => found,
  });
};

/** A drawn lesson, and the lessons shown so far with it, which the next draw takes. */
interface SideTripDraw {
  readonly id: string;
  readonly shown: readonly string[];
}

/**
 * Draws the next of `stories` after those in `shown`, oldest first, with
 * `random`, a number from 0 up to 1. Each is drawn once before any comes
 * again, and one from another category than the last, or else from another
 * part of it, comes first.
 */
export const drawSideTrip = (
  stories: Stories,
  shown: readonly string[],
  random: number
): SideTripDraw => {
  const { before, rest } = Array.match(
    stories.filter(({ id }) => !shown.includes(id)),
    {
      onEmpty: () => ({ before: [], rest: stories }),
      onNonEmpty: (unshown) => ({ before: shown, rest: unshown }),
    }
  );
  const candidates = Option.match(
    Array.findFirst(stories, ({ id }) => id === shown.at(-1)),
    {
      onNone: () => rest,
      onSome: (last) => followersOf(last, rest),
    }
  );
  const { id } = Array.getUnsafe(
    candidates,
    Math.floor(random * candidates.length)
  );
  return { id, shown: [...before, id] };
};
