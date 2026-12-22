import { Array, Match, Option, String } from "effect";
import { boxPlaceOf, formatPlaceLabel } from "./detail-meta.ts";
import type { LessonLine, LessonLines, RoadmapNode } from "./graph.ts";
import { classifyLine } from "./lesson.ts";
import { MERGED_ITEMS } from "./merged-items.content.ts";
import type { SharedOpening } from "./opening.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";
import { CATEGORIES, NODES, TRACKS } from "./roadmap.content.ts";
import {
  imagePathOf,
  itemPath,
  pageTitle,
  slidePath,
  slideTitle,
} from "./share-path.ts";

const NODE_BY_ID = new Map(NODES.map((node) => [node.id, node]));

/** What a shared address leads to: something to open, another address, or nothing. */
type SharedAddress =
  | { readonly kind: "missing" }
  | { readonly kind: "moved"; readonly path: ItemPath }
  | { readonly kind: "opens"; readonly opening: SharedOpening };

type ItemPath = ReturnType<typeof itemPath>;

/** The part of an address after `/items/`, as the router hands it over. */
interface AddressPart {
  readonly address?: string;
}

const nodeOf = (id: string): Option.Option<RoadmapNode> =>
  Option.fromNullishOr(NODE_BY_ID.get(id));

const linesOf = ({ mode }: RoadmapNode): Option.Option<LessonLines> => {
  if (mode.kind === "dialog") {
    return Option.some(mode.lines);
  }
  return Option.none();
};

/** A slide's number written the one way its address writes it, so no slide has two addresses. */
const SLIDE_NUMBER = /^[1-9]\d*$/u;

const placeAmong = (lines: LessonLines, slide: string): Option.Option<number> =>
  Option.some(slide).pipe(
    Option.filter((text) => SLIDE_NUMBER.test(text)),
    Option.map(Number),
    Option.filter((place) => place <= lines.length)
  );

const MISSING: SharedAddress = { kind: "missing" };

const readItem = (id: string): SharedAddress => {
  if (NODE_BY_ID.has(id)) {
    return { kind: "opens", opening: { id, kind: "item" } };
  }
  return Option.match(Option.fromNullishOr(MERGED_ITEMS.get(id)), {
    onNone: () => MISSING,
    onSome: (mergedInto) => ({ kind: "moved", path: itemPath(mergedInto) }),
  });
};

const readSlide = (id: string, slide: string): SharedAddress => {
  const item = readItem(id);
  if (item.kind !== "opens") {
    return item;
  }
  return Option.match(
    nodeOf(id).pipe(
      Option.flatMap(linesOf),
      Option.flatMap((lines) => placeAmong(lines, slide))
    ),
    {
      onNone: () => ({ kind: "moved", path: itemPath(id) }),
      onSome: (place) => ({
        kind: "opens",
        opening: { id, kind: "slide", place },
      }),
    }
  );
};

/** The slash an app or a person may add at the end of a link. */
const TRAILING_SLASH = /\/$/u;

const readParts = (address: string): SharedAddress => {
  const [id, slide, ...rest] = String.split(
    address.replace(TRAILING_SLASH, ""),
    "/"
  );
  if (Array.isReadonlyArrayNonEmpty(rest)) {
    return MISSING;
  }
  return Option.match(Option.fromNullishOr(slide), {
    onNone: () => readItem(id),
    onSome: (number) => readSlide(id, number),
  });
};

/**
 * What an address leads to, `address` naming an item, or an item and the
 * number of one of its slides. A slide the item does not have leads to the
 * item, and an item folded into another leads to that one.
 */
export const readSharedAddress = ({ address }: AddressPart): SharedAddress =>
  Option.match(Option.fromNullishOr(address), {
    onNone: () => MISSING,
    onSome: readParts,
  });

/** The page's props for `address`, or what `answers` makes of an address that opens nothing. */
export const sharedPageProps = <Moved, Missing>(
  address: SharedAddress,
  answers: {
    readonly missing: () => Missing;
    readonly moved: (path: ItemPath) => Moved;
  }
) => {
  if (address.kind === "missing") {
    return answers.missing();
  }
  if (address.kind === "moved") {
    return answers.moved(address.path);
  }
  return { opening: address.opening };
};

const textPicture = (text: string) => ({ kind: "text", text }) as const;

const describedPicture = ({ description }: { readonly description: string }) =>
  textPicture(description);

/**
 * What a picture of `line` holds. A diagram, code and a material to work with
 * cannot be used in a picture, so their descriptions stand for them, and a
 * question leaves out the thinking folded under it.
 */
export const pictureOf = (line: LessonLine) =>
  Match.value(classifyLine(line)).pipe(
    Match.discriminatorsExhaustive("kind")({
      code: describedPicture,
      comparison: ({ note = "", sides }) =>
        ({ columns: sides, kind: "columns", note }) as const,
      example: ({ text }) =>
        ({ kind: "example", label: LESSON_COPY.example, text }) as const,
      interactive: describedPicture,
      list: ({ items }) => ({ items, kind: "list" }) as const,
      mermaid: describedPicture,
      paragraph: ({ text }) => textPicture(text),
      question: ({ question }) => textPicture(question),
      quote: ({ source, text }) => ({ kind: "quote", source, text }) as const,
      statement: ({ text }) => ({ kind: "statement", text }) as const,
    })
  );

type Picture = ReturnType<typeof pictureOf>;

/** The words of a picture in the order they are read. */
export const wordsOf = (picture: Picture): string => {
  if (picture.kind === "list") {
    return picture.items.join(" ");
  }
  if (picture.kind === "columns") {
    return [
      ...picture.columns.map(
        ({ heading, items }) => `${heading}: ${items.join(" ")}`
      ),
      picture.note,
    ]
      .join(" ")
      .trim();
  }
  return picture.text;
};

const itemPage = (node: RoadmapNode) => {
  const { category, categoryLabel, trackLabel } = boxPlaceOf(
    node.track,
    node,
    TRACKS,
    CATEGORIES
  );
  const path = itemPath(node.id);
  return {
    card: {
      category,
      kind: "item",
      placeLabel: formatPlaceLabel(categoryLabel, trackLabel, node.title),
      summary: node.summary,
      title: node.title,
    },
    description: node.summary,
    imagePath: imagePathOf(path),
    pageTitle: pageTitle(node.title),
    path,
    title: node.title,
  } as const;
};

const slidePage = (node: RoadmapNode, place: number) =>
  linesOf(node).pipe(
    Option.flatMap((lines) =>
      Option.map(Array.get(lines, place - 1), (line) => {
        const content = pictureOf(line);
        const path = slidePath(node.id, place);
        const title = slideTitle(node.title, place, lines.length);
        return {
          card: {
            at: place,
            content,
            kind: "slide",
            title: node.title,
            total: lines.length,
          },
          description: wordsOf(content),
          imagePath: imagePathOf(path),
          pageTitle: pageTitle(title),
          path,
          title,
        } as const;
      })
    )
  );

type SharedPage =
  | ReturnType<typeof itemPage>
  | Option.Option.Value<ReturnType<typeof slidePage>>;

/** How a shared page introduces what `opening` opens, in its head and in its picture, or none where the map holds no such thing. */
export const sharedPageOf = (
  opening: SharedOpening
): Option.Option<SharedPage> =>
  Option.flatMap(nodeOf(opening.id), (node): Option.Option<SharedPage> => {
    if (opening.kind === "item") {
      return Option.some(itemPage(node));
    }
    return slidePage(node, opening.place);
  });

/** What `sharedPageOf` says of what `address` opens, or none for an address that opens nothing. */
export const sharedPageAt = (
  address: SharedAddress
): Option.Option<SharedPage> => {
  if (address.kind === "opens") {
    return sharedPageOf(address.opening);
  }
  return Option.none();
};
