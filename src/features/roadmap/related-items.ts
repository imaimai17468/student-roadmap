import { Array, Option } from "effect";
import type {
  Breadcrumb,
  BreadcrumbBox,
  BreadcrumbPlaces,
} from "./breadcrumb.ts";
import { breadcrumbOf } from "./breadcrumb.ts";

/** A pointer from one item to another that a reader of the first may want next, and why. */
export interface RelatedLink {
  readonly fromId: string;
  /** One sentence that says how the two are connected. */
  readonly reason: string;
  readonly toId: string;
}

/** A linked item as the reader is offered it. */
export interface RelatedItem {
  readonly id: string;
  /** The key of the box the item is opened at. */
  readonly key: string;
  /** The names of the track and of the item it hangs under, the wider first. */
  readonly place: readonly string[];
  readonly reason: string;
  readonly title: string;
}

/** Where the linked items are looked up. */
interface RelatedSources {
  /** The boxes of each item, the box in the item's own place first. */
  readonly boxesById: ReadonlyMap<string, readonly BreadcrumbBox[]>;
  readonly places: BreadcrumbPlaces;
}

/**
 * The names of the first and the last box `breadcrumb` leads down through: its
 * track, and the item it hangs under, once where they are the same.
 */
const placeNamesOf = (breadcrumb: Breadcrumb): readonly string[] => {
  if (breadcrumb.kind === "shown") {
    const boxes = breadcrumb.above.filter((crumb) => crumb.kind === "box");
    return Array.dedupe(
      [...boxes.slice(0, 1), ...boxes.slice(-1)].map(({ label }) => label)
    );
  }
  return [];
};

/** The items `links` leads to from the item `id`, in their order, leaving out one the map draws no box for. */
export const relatedItemsOf = (
  id: string,
  links: readonly RelatedLink[],
  { boxesById, places }: RelatedSources
): readonly RelatedItem[] =>
  links
    .filter((link) => link.fromId === id)
    .flatMap(({ reason, toId }) =>
      Option.toArray(
        Option.fromNullishOr(boxesById.get(toId)).pipe(
          Option.flatMap(Array.head),
          Option.map(({ key, node: { title } }) => ({
            id: toId,
            key,
            place: placeNamesOf(breadcrumbOf(key, places)),
            reason,
            title,
          }))
        )
      )
    );
