import { Option } from "effect";
import { nodeRoleOf } from "./graph.ts";
import type { NodeRole, Tier } from "./graph.ts";
import type { Lock } from "./lock.ts";
import { TRACK_INTRO_NAME } from "./track-lessons.content.ts";

/**
 * How the lock hint names a blocker: its title in brackets, and a track's
 * head as that track's 「はじめに」, so its title, the track's name, does not
 * read as the whole track.
 */
const BLOCKER_PHRASES = {
  head: (title: string) => `「${title}」の「${TRACK_INTRO_NAME}」`,
  hub: (title: string) => `「${title}」`,
  step: (title: string) => `「${title}」`,
} satisfies Record<NodeRole, (title: string) => string>;

/** The names of a lock's blockers as the hint says them, skipping an id `nodes` does not hold. */
export const blockerPhrases = (
  lock: Lock,
  nodes: ReadonlyMap<string, { readonly tier: Tier; readonly title: string }>
): readonly string[] => {
  if (lock.kind === "open") {
    return [];
  }
  return lock.blockers.flatMap((id) =>
    Option.toArray(
      Option.map(Option.fromNullishOr(nodes.get(id)), (node) =>
        BLOCKER_PHRASES[nodeRoleOf(node.tier)](node.title)
      )
    )
  );
};
