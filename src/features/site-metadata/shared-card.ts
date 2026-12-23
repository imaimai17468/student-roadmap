import { Match, Option } from "effect";
import { html } from "void/html";
import type { HtmlEscapedString } from "void/html";
import guideAvatar from "../../../public/guide-avatar.webp?inline";
import {
  INDENT_EMS,
  ITEM_SUMMARY,
  ITEM_TITLE,
  SLIDE_TEXT,
  SLIDE_TITLE,
} from "./shared-card.tuning.ts";
import { drawDiagram } from "./shared-diagram.ts";
import type { SharedDiagram } from "./shared-diagram.ts";
import { SITE_METADATA } from "./site-metadata.content.ts";
import { fittedStyle, linesOf, linesOfEach } from "./text-fit.ts";

/** What a slide of words holds in its picture. */
type WordsContent =
  | { readonly kind: "text"; readonly text: string }
  | { readonly kind: "statement"; readonly text: string }
  | {
      readonly kind: "example";
      readonly label: string;
      readonly text: string;
    }
  | { readonly kind: "quote"; readonly source: string; readonly text: string }
  | { readonly items: readonly string[]; readonly kind: "list" }
  | {
      readonly columns: readonly {
        readonly heading: string;
        readonly items: readonly string[];
      }[];
      readonly kind: "columns";
      /** What holds across the columns, empty where nothing is said. */
      readonly note: string;
    };

/** What a slide's picture holds under its title. */
export type SlideContent =
  | WordsContent
  | (SharedDiagram & { readonly kind: "diagram" });

const CATEGORY_DOT = {
  ability: "bg-category-ability",
  self: "bg-category-self",
  society: "bg-category-society",
  start: "bg-category-start",
};

/** What a shared address is drawn as: an item of the map, or a slide of its lesson. */
export type SharedCard =
  | {
      readonly category: keyof typeof CATEGORY_DOT;
      readonly kind: "item";
      readonly placeLabel: string;
      readonly summary: string;
      readonly title: string;
    }
  | {
      readonly at: number;
      readonly content: SlideContent;
      readonly kind: "slide";
      readonly title: string;
      readonly total: number;
    };

type Markup = HtmlEscapedString | Promise<HtmlEscapedString>;

/** Sets a slide's words at the largest size at which `texts`, each on lines of its own, fit. */
const slideStyle = (texts: readonly string[]): string =>
  fittedStyle(SLIDE_TEXT, (ems) => linesOfEach(texts, ems));

const drawWords = (content: WordsContent): Markup =>
  Match.value(content).pipe(
    Match.discriminatorsExhaustive("kind")({
      columns: ({ columns, note }) => {
        const count = columns.length;
        const tallest = (ems: number) =>
          Math.max(
            ...columns.map(({ heading, items }) =>
              linesOfEach([heading, ...items], ems / count - INDENT_EMS)
            )
          );
        return html`<div
          style="${fittedStyle(
            SLIDE_TEXT,
            (ems) => tallest(ems) + 1 + linesOf(note, ems)
          )}"
        >
          <div
            class="grid gap-[1em] pb-[1em]"
            style="grid-template-columns: repeat(${count}, minmax(0, 1fr))"
          >
            ${columns.map(
              ({ heading, items }) =>
                html`<section>
                  <h2 class="font-bold">${heading}</h2>
                  ${items.map((item) => html`<p>${item}</p>`)}
                </section>`
            )}
          </div>
          <p class="text-muted-foreground">${note}</p>
        </div>`;
      },
      example: ({ label, text }) =>
        html`<div style="${slideStyle([label, text])}">
          <p class="text-muted-foreground">${label}</p>
          <p>${text}</p>
        </div>`,
      list: ({ items }) =>
        html`<ul
          class="list-disc pl-[1.25em]"
          style="${fittedStyle(SLIDE_TEXT, (ems) =>
            linesOfEach(items, ems - INDENT_EMS)
          )}"
        >
          ${items.map((item) => html`<li>${item}</li>`)}
        </ul>`,
      quote: ({ source, text }) => {
        const quoted = `「${text}」`;
        return html`<div style="${slideStyle([quoted, source])}">
          <p>${quoted}</p>
          <p class="text-muted-foreground">${source}</p>
        </div>`;
      },
      // Balanced lines are shorter than full ones, so one more is counted.
      statement: ({ text }) =>
        html`<p
          class="flex h-full items-center justify-center text-center font-bold text-balance"
          style="${fittedStyle(SLIDE_TEXT, (ems) => linesOf(text, ems) + 1)}"
        >
          ${text}
        </p>`,
      text: ({ text }) => html`<p style="${slideStyle([text])}">${text}</p>`,
    })
  );

/** What stands under the band: a diagram, or words beside the guide, which stand for a diagram that cannot be drawn. */
const drawContent = (content: SlideContent): Markup => {
  if (content.kind === "diagram") {
    return Option.getOrElse(drawDiagram(content), () =>
      drawContent({ kind: "text", text: content.description })
    );
  }
  return html`<div class="min-h-0 flex-1 pt-8 pr-15 pb-4 pl-42 font-semibold">
    ${drawWords(content)}
  </div>`;
};

/** The line at the foot of the picture: the site's name, and `place` where the picture is one of several. */
const drawFoot = (place: string): Markup =>
  html`<footer
    class="absolute inset-x-12 bottom-7 flex justify-between text-2xl font-semibold text-muted-foreground"
  >
    <span>${SITE_METADATA.title}</span>
    <span>${place}</span>
  </footer>`;

/**
 * The picture a shared address is shown with, in the light theme's tokens and
 * the classes the pages use. Text is set at the largest size that fits.
 */
export const drawSharedCard = (card: SharedCard): Markup => {
  if (card.kind === "item") {
    return html`<main
      class="relative flex h-full flex-col justify-center gap-6 bg-map-surface p-18 text-foreground"
    >
      <p class="flex items-center gap-3 text-2xl text-muted-foreground">
        <span
          class="size-4.5 rounded-full ${CATEGORY_DOT[card.category]}"
        ></span>
        ${card.placeLabel}
      </p>
      <h1
        class="font-bold"
        style="${fittedStyle(ITEM_TITLE, (ems) => linesOf(card.title, ems))}"
      >
        ${card.title}
      </h1>
      <p
        style="${fittedStyle(ITEM_SUMMARY, (ems) =>
          linesOf(card.summary, ems)
        )}"
      >
        ${card.summary}
      </p>
      ${drawFoot("")}
    </main>`;
  }
  return html`<main class="relative h-full bg-map-surface text-foreground">
    <article
      class="absolute inset-x-12 top-12 bottom-25 flex flex-col overflow-hidden rounded-3xl border bg-map-card"
    >
      <h1
        class="flex h-22 shrink-0 items-center bg-strong pr-9 pl-42 font-bold text-on-strong"
        style="${fittedStyle(SLIDE_TITLE, (ems) => linesOf(card.title, ems))}"
      >
        ${card.title}
      </h1>
      ${drawContent(card.content)}
    </article>
    <img
      alt=""
      class="absolute top-18 left-18 size-27 rounded-full border bg-map-card"
      src="${guideAvatar}"
    />
    ${drawFoot(`${card.at} / ${card.total}`)}
  </main>`;
};
