import { Array, Option } from "effect";
import type { RoadmapEdge, TrackId } from "./graph.ts";
import { quotedNameOf } from "./item-name.ts";
import type { Lock, Needs } from "./lock.ts";
import { TRACK_INTRO_NAME } from "./track-lessons.content.ts";

/**
 * How the lock hint names a blocker: as `quotedNameOf` names it, and an item
 * titled after its own track as that track's 「はじめに」, so the track's name
 * does not read as the whole track.
 */
const BLOCKER_PHRASES = {
  false: (named: Option.Option<string>) => named,
  true: (named: Option.Option<string>) =>
    named.pipe(Option.map((name) => `${name}の「${TRACK_INTRO_NAME}」`)),
} satisfies Record<
  `${boolean}`,
  (named: Option.Option<string>) => Option.Option<string>
>;

/**
 * The word that joins two blockers in the hint: 「と」 where every one has to
 * be done, 「か」 where any one opens the item.
 */
const JOINERS = {
  every: "と",
  one: "か",
} satisfies Record<Needs, string>;

/**
 * The names of a lock's blockers as the hint says them, in order, each but
 * the first led by the word that joins it to the one before, skipping an id
 * `nodes` does not hold. `edges` tells apart two items of one title.
 */
export const blockerPhrases = (
  lock: Lock,
  nodes: ReadonlyMap<
    string,
    { readonly title: string; readonly track: TrackId }
  >,
  trackLabels: ReadonlyMap<TrackId, string>,
  edges: readonly RoadmapEdge[]
): readonly string[] => {
  if (lock.kind === "open") {
    return [];
  }
  const joiner = JOINERS[lock.needs];
  const titles = new Map(
    [...nodes].map(([id, node]): readonly [string, string] => [id, node.title])
  );
  const names = lock.blockers.flatMap((id) =>
    Option.toArray(
      Option.flatMap(Option.fromNullishOr(nodes.get(id)), (node) => {
        const namesTrack = trackLabels.get(node.track) === node.title;
        return BLOCKER_PHRASES[`${namesTrack}`](
          quotedNameOf(id, titles, edges)
        );
      })
    )
  );
  return Array.match(names, {
    onEmpty: () => [],
    onNonEmpty: ([first, ...rest]) => [
      first,
      ...rest.map((name) => joiner + name),
    ],
  });
};
