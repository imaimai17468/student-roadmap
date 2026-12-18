import { Option } from "effect";
import type { PlacedNode, TrackId } from "./graph.ts";

/**
 * The track each box sits in, by its key: the track of the item whose comb
 * it hangs on, which is another track's where the item is shared with it,
 * or its own item's track where it hangs on no comb.
 */
export const boxTracksOf = (
  boxes: readonly PlacedNode[]
): ReadonlyMap<string, TrackId> => {
  const trackById = new Map(
    boxes.map((box): readonly [string, TrackId] => [
      box.node.id,
      box.node.track,
    ])
  );
  return new Map(
    boxes.map((box): readonly [string, TrackId] => [
      box.key,
      box.parentId.pipe(
        Option.flatMap((parentId) =>
          Option.fromNullishOr(trackById.get(parentId))
        ),
        Option.getOrElse(() => box.node.track)
      ),
    ])
  );
};
