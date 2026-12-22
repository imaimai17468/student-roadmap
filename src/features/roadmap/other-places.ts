import { Array, Option } from "effect";
import type { PlacedNode, RoadmapEdge } from "./graph.ts";
import { sharedIdsOf } from "./graph.ts";
import { quotedNameOf } from "./item-name.ts";
import { PAGE_COPY } from "./roadmap-ui.content.ts";

/** Another box of the same item: its key, and the name of the item it hangs under there. */
export interface OtherPlace {
  readonly key: string;
  readonly parentName: string;
}

/** The item `box` hangs under, named as `quotedNameOf` names it. */
const parentNameOf = (
  box: PlacedNode,
  titles: ReadonlyMap<string, string>,
  edges: readonly RoadmapEdge[]
): Option.Option<string> =>
  box.parentId.pipe(
    Option.flatMap((parentId) => quotedNameOf(parentId, titles, edges))
  );

/**
 * The other boxes of the item whose box is `key`, each named by the item it
 * hangs under as `quotedNameOf` names it.
 */
export const otherPlacesOf = (
  key: string,
  boxes: readonly PlacedNode[],
  titles: ReadonlyMap<string, string>,
  edges: readonly RoadmapEdge[]
): readonly OtherPlace[] =>
  Option.match(
    Array.findFirst(boxes, (box) => box.key === key),
    {
      onNone: () => [],
      onSome: (own) =>
        boxes
          .filter((box) => box.node.id === own.node.id && box.key !== own.key)
          .flatMap((box) =>
            Option.toArray(
              Option.map(parentNameOf(box, titles, edges), (parentName) => ({
                key: box.key,
                parentName,
              }))
            )
          ),
    }
  );

/**
 * What a screen reader hears after each box's state, by box key: for a box
 * of an item with boxes under several parents, the parent this box hangs
 * under and that the item stands elsewhere too, so its boxes sound apart.
 * Other boxes hear nothing more and are left out.
 */
export const boxNotesOf = (
  boxes: readonly PlacedNode[],
  titles: ReadonlyMap<string, string>,
  edges: readonly RoadmapEdge[]
): ReadonlyMap<string, readonly string[]> => {
  const shared = sharedIdsOf(boxes);
  return new Map(
    boxes.flatMap((box): (readonly [string, readonly string[]])[] => {
      if (!shared.has(box.node.id)) {
        return [];
      }
      return [
        [
          box.key,
          [
            ...Option.toArray(
              parentNameOf(box, titles, edges).pipe(
                Option.map((name) => `${name}${PAGE_COPY.underEnding}`)
              )
            ),
            PAGE_COPY.elsewhereNote,
          ],
        ],
      ];
    })
  );
};
