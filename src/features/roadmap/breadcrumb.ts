import { Array, Option } from "effect";
import type { Category, PlacedNode, Track } from "./graph.ts";

/** The part of a box the breadcrumb reads. */
export type BreadcrumbBox = Pick<PlacedNode, "key" | "parentKeys" | "track"> & {
  readonly node: Pick<PlacedNode["node"], "title">;
};

/** What names the parts of the map and finds the box each part leads to. */
export interface BreadcrumbPlaces {
  readonly boxes: ReadonlyMap<string, BreadcrumbBox>;
  readonly categories: readonly Pick<Category, "id" | "label">[];
  readonly tracks: readonly Pick<Track, "category" | "id" | "label">[];
}

/** A step of the breadcrumb that is a box on the map, which the reader can open. */
export interface BoxCrumb {
  readonly key: string;
  readonly kind: "box";
  readonly label: string;
}

/**
 * One step of the breadcrumb: a box, or the category the track sits in, which
 * is no box and so opens nothing.
 */
export type Crumb =
  | BoxCrumb
  | { readonly kind: "category"; readonly label: string };

/**
 * The breadcrumb over the map: nothing while no box is open, and otherwise
 * the steps from the whole map down to the open box, which the trail opens
 * with a button for the whole map and so leaves out, and the open box itself.
 */
export type Breadcrumb =
  | { readonly kind: "none" }
  | {
      readonly above: readonly Crumb[];
      readonly current: BoxCrumb;
      readonly kind: "shown";
    };

const NO_BREADCRUMB: Breadcrumb = { kind: "none" };

/**
 * The boxes from the first box of `key`'s track down to `key`, following the
 * box each box is laid out from. A key the map does not hold has none.
 */
const pathTo = (
  key: string,
  boxes: ReadonlyMap<string, BreadcrumbBox>
): readonly BreadcrumbBox[] =>
  Option.match(Option.fromNullishOr(boxes.get(key)), {
    onNone: () => [],
    onSome: (box) =>
      Option.match(Array.head(box.parentKeys), {
        onNone: () => [box],
        onSome: (parentKey) => [...pathTo(parentKey, boxes), box],
      }),
  });

type ListedTrack = Pick<Track, "category" | "label">;

/**
 * The category step above a track's first box, named for the category
 * `track` sits in. A track no category lists has none, and nor does a
 * category named as its track is, which would name the same part twice in a
 * row.
 */
const categoryCrumbOf = (
  track: ListedTrack,
  categories: BreadcrumbPlaces["categories"]
): Option.Option<Crumb> =>
  Array.findFirst(
    categories,
    (category) => category.id === track.category
  ).pipe(
    Option.filter((category) => category.label !== track.label),
    Option.map((category): Crumb => ({
      kind: "category",
      label: category.label,
    }))
  );

/**
 * The breadcrumb to the box keyed `key`: the category, the track, named for
 * its first box, and each box below that down to the box keyed `key`. A key
 * the map does not hold, such as the empty key of a closed panel, has none.
 * A track the map does not list names its first box by the box's title.
 */
export const breadcrumbOf = (
  key: string,
  places: BreadcrumbPlaces
): Breadcrumb =>
  Array.match(pathTo(key, places.boxes), {
    onEmpty: () => NO_BREADCRUMB,
    onNonEmpty: ([first, ...below]) => {
      const track = Array.findFirst(
        places.tracks,
        (listed) => listed.id === first.track
      );
      const boxCrumbs: Array.NonEmptyReadonlyArray<BoxCrumb> = [
        {
          key: first.key,
          kind: "box",
          label: Option.match(track, {
            onNone: () => first.node.title,
            onSome: (listed) => listed.label,
          }),
        },
        ...below.map((box): BoxCrumb => ({
          key: box.key,
          kind: "box",
          label: box.node.title,
        })),
      ];
      return {
        above: [
          ...Option.toArray(
            track.pipe(
              Option.flatMap((listed) =>
                categoryCrumbOf(listed, places.categories)
              )
            )
          ),
          ...Array.initNonEmpty(boxCrumbs),
        ],
        current: Array.lastNonEmpty(boxCrumbs),
        kind: "shown",
      };
    },
  });
