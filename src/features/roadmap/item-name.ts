import { Array, Option } from "effect";
import type { RoadmapEdge } from "./graph.ts";
import { previousOf } from "./graph.ts";

const quoted = (title: string) => `「${title}」`;

/**
 * The item `id` named in brackets by its title. Where another item shares
 * that title, the item before it is named as well, as
 * 「バックエンド」の「プログラミング言語」, so the reader can tell which of
 * them is meant. None where `titles` does not hold the item.
 */
export const quotedNameOf = (
  id: string,
  titles: ReadonlyMap<string, string>,
  edges: readonly RoadmapEdge[]
): Option.Option<string> =>
  Option.map(Option.fromNullishOr(titles.get(id)), (title) => {
    const isShared = [...titles].some(
      ([otherId, other]) => otherId !== id && other === title
    );
    if (!isShared) {
      return quoted(title);
    }
    return Option.match(
      Option.flatMap(Array.head(previousOf(id, edges)), (above) =>
        Option.fromNullishOr(titles.get(above))
      ),
      {
        onNone: () => quoted(title),
        onSome: (above) => `${quoted(above)}の${quoted(title)}`,
      }
    );
  });
