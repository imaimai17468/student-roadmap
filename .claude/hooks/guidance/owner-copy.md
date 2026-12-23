---
description: How the owner's lessons and the map's items may be changed, and how a lesson's diagram is written for a wide card and for a phone
paths: src/features/roadmap/*.content.ts
---

# The owner's writing

A lesson's lines are the owner's text, entered exactly as the owner gave it, one paragraph to a line. A lesson changes only where the owner has supplied its full replacement text. Where an issue asks to remove overlap, tighten, or restructure lessons without giving that text, keep the current lines and ask the owner for the text, even when the overlap looks plain, because a summary or a rewrite by an agent loses the owner's own thinking and voice, which is what the lessons are for.

Text ChatGPT wrote at the owner's request counts as text the owner gave: the owner approved publishing it without reading it first, so merge and deploy it once its facts and the checks hold, and report what went out. What the owner relies on instead is that ChatGPT's wording reaches the site unchanged, so send a correction back to ChatGPT rather than rewording a line yourself, and check against the source any line that says what a named person did or found, because a wrong one misstates a real person in public. A lesson an agent wrote or reworded without ChatGPT still waits for the owner.

A lesson makes a claim. The owner read a set of lessons built from scenes with invented students and could not tell what they were saying, so a lesson states what the owner holds within its first paragraphs, takes on the criticism people actually make of its subject, says how far that criticism is right, and ends on what the reader can do about it. An example serves the claim in a sentence or two. When asking ChatGPT for a lesson, give it 「スクラム」 (`tp-team-scrum`) as the model rather than asking for a scene, because the request decides which of the two comes back.

Every lesson speaks as the owner. The owner found that too many lessons reported what a named person had said and then commented on it, and asked for all of them to be the owner's own writing. So a lesson names no person and no article as the holder of a view: the claim is the owner's, with the owner's reason and example. What someone else measured, proved or suffered stays a fact about the world, with its year and without the person (「2025年に、〜を調べた研究があります」), because telling it as the owner's own work would be false. A term or a method somebody coined keeps its origin in one clause for the same reason. The lesson no longer shows where a fact came from, so record its source in `docs/editorial-review/sources.md`.

Items (steps and reflection prompts) are different: their titles and descriptions may be written, merged, or removed by an agent following the policy the issue states. When an item is folded into another, add the pair to `MERGED_ITEMS` in `merged-items.content.ts`, so a status already saved for the folded item carries over to the one that took it over.

A lesson carries no reading list. The owner asked for the references to come off the lessons, so where an issue lists 参考資料 for a lesson, enter its lines and leave the links out; a step may still link what it asks the student to read, and `roadmap.content.test.ts` refuses a lesson with links.

## A lesson's diagrams

A diagram is written twice in its line, `source` for a wide card and `narrowSource` for a phone, and the page shows the one that fits the card. Both hold the same nodes, subgraphs, arrows, ids and words, so `shown` and every arrow work in either, and the drawings' test names a part, a word or a look (a line's pattern or head, a box's shape) that differs. Only the layout changes: where `<br/>` breaks a label, how long a link is, and `~~~`, which places two boxes and draws no line.

**Write `source` with `flowchart LR` where the steps run in a line.** Its labels shrink with the card, so the fewer boxes stand in a row, the larger they read. At 1280px the card is about 1,070px wide, and a drawing up to about 1,300px wide keeps its 16px labels at 13px there.

**Write `narrowSource` with `flowchart TB`, at most 284px wide.** Use `flowchart LR` only where the boxes form separate pairs, or where two subgraphs that each run `direction TB` stand side by side, because both stay within that width and are shorter than a column. The width keeps its labels at 16px on a 390px phone and at 13px or more on a 320px one, with nothing to scroll sideways. Aim for 450px or less in height, which is what a slide shows of it at 390×844 before the reader scrolls. A label never wraps on its own, so put `<br/>` between words, never inside one, where a line runs past about 12 characters, or about 6 where three boxes share a row.

Where the drawing is still too wide, change the placement and keep every branch:

1. Lower one of the branches with a longer link, `B ---> D` beside `B --> C`, so its box stands under its neighbours instead of between them.
2. Put the parallel boxes in one subgraph, stacked with `~~~`, and draw the arrow to the subgraph. Do it in `source` as well, because the two forms hold the same arrows.
3. Where neither fits it, add the diagram's name to `DIAGRAMS_WIDER_THAN_A_PHONE` in `scripts/diagrams/diagram-tree.ts` and put the first step at the left edge, because the reader starts there and scrolls right.

Run `bun run diagrams`, which draws both forms and prints the size of each as the last two numbers of its view box, and commit the `.diagram.json` files with the lesson. Then run `bunx vp test run scripts/diagrams`, which fails on a form not drawn since its source changed, on a narrow one over 284px, and on a part, a word or a look the two forms do not share. Last, open the slide at 390px and at 1280px and read it: no test sees a line crossing a label, or a box that stands inside a subgraph in one form and outside it in the other.
