#!/usr/bin/env bun

/**
 * ```
 * bun run diagrams
 * ```
 *
 * Draws both Mermaid sources of every lesson diagram with mermaid-cli, in a
 * headless Chrome that Puppeteer downloads to its cache on the first run,
 * turns each SVG into the element tree the app builds, writes it beside the
 * lessons as `<name>.diagram.json` for a wide card and
 * `<name>.narrow.diagram.json` for a phone, prints the size each was drawn
 * at, and removes each drawing no lesson names any more.
 * Labels are drawn as SVG text in M PLUS 3, the app's own face, so they keep
 * the width they were measured at. Run it after writing or changing a
 * diagram's source, and commit what it writes: CI runs no browser, and its
 * test fails while a diagram's drawing is missing or was drawn from another
 * source, while a narrow one is wider than a phone holds, and while the two
 * forms differ in which boxes and lines they hold, how those look, or a word.
 */

import { spawnSync } from "node:child_process";
import { readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { renderMermaid } from "@mermaid-js/mermaid-cli";
import { JSDOM } from "jsdom";
import { launch } from "puppeteer";
import { NODES } from "../../src/features/roadmap/roadmap.content.ts";
import {
  DIAGRAMS_WIDER_THAN_A_PHONE,
  DIAGRAM_DIRECTORY,
  collectLessonDiagrams,
  convertDiagramSvg,
  findOrphanDiagramFiles,
  planDrawings,
} from "./diagram-tree.ts";

const FONT_CSS = new URL(
  "../../src/shared/fonts/mplus3/mplus3.css",
  import.meta.url
);

const diagrams = collectLessonDiagrams(NODES);
const directory = path.resolve(import.meta.dirname, "../..", DIAGRAM_DIRECTORY);
const { DOMParser } = new JSDOM().window;

await using browser = await launch({ headless: "shell" });
const written = await Promise.all(
  diagrams
    .flatMap((diagram) =>
      Object.values(planDrawings(diagram, DIAGRAMS_WIDER_THAN_A_PHONE))
    )
    .map(async (plan) => {
      const { data } = await renderMermaid(browser, plan.source, "svg", {
        backgroundColor: "transparent",
        customFontCSS: [{ cssUrl: FONT_CSS }],
        fontEmbed: false,
        mermaidConfig: plan.config,
        svgId: plan.svgId,
      });
      const svg = new DOMParser().parseFromString(
        new TextDecoder().decode(data),
        "image/svg+xml"
      ).documentElement;
      const file = path.join(directory, plan.file);
      const drawing = convertDiagramSvg(svg, plan);
      await writeFile(file, JSON.stringify(drawing));
      console.log(`drew ${plan.file}, view box ${drawing.attributes.viewBox}`);
      return file;
    })
);

spawnSync("bunx", ["vp", "fmt", ...written], { stdio: "inherit" });

await Promise.all(
  findOrphanDiagramFiles(await readdir(directory), diagrams).map(
    async (file) => {
      await rm(path.join(directory, file));
      console.log(`removed ${file}`);
    }
  )
);
