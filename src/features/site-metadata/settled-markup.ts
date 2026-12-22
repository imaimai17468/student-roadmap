import { Effect } from "effect";
import type { HtmlEscapedString } from "void/html";
import { settle } from "@/shared/lib/settled";

/**
 * The markup an `html` template produced as a plain string, waiting for it
 * where the template interpolated a promise. The template hands back a
 * `String` object, which `Hash.hash` would walk character by character.
 */
export const settledMarkup = (
  markup: HtmlEscapedString | Promise<HtmlEscapedString>
): Effect.Effect<string> => settle(markup).pipe(Effect.map(String));
