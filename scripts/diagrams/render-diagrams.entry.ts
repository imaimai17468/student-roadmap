#!/usr/bin/env bun

/**
 * ```
 * bun run diagrams
 * ```
 *
 * Draws every lesson diagram's Mermaid source with mermaid-cli, in a headless
 * Chrome that Puppeteer downloads to its cache on the first run, turns each
 * SVG into the element tree the app builds, writes it beside the lessons as
 * `<name>.diagram.json`, and removes each drawing no lesson names any more.
 * Labels are drawn as SVG text in M PLUS 3, the app's own face, so they keep
 * the width they were measured at. Run it after writing or changing a
 * diagram's source, and commit what it writes: CI runs no browser, and its
 * test fails while a diagram's drawing is missing or was drawn from another
 * source.
 */

import { spawnSync } from "node:child_process";
import { readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { renderMermaid } from "@mermaid-js/mermaid-cli";
import { JSDOM } from "jsdom";
import { launch } from "puppeteer";
import {
  diagramFileName,
  diagramSvgId,
} from "../../src/features/roadmap/lesson-diagram-file.ts";
import { NODES } from "../../src/features/roadmap/roadmap.content.ts";
import {
  DIAGRAM_DIRECTORY,
  DIAGRAM_MERMAID_CONFIG,
  collectLessonDiagrams,
  convertDiagramSvg,
  findOrphanDiagramFiles,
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
  diagrams.map(async (diagram) => {
    const { data } = await renderMermaid(browser, diagram.source, "svg", {
      backgroundColor: "transparent",
      customFontCSS: [{ cssUrl: FONT_CSS }],
      fontEmbed: false,
      mermaidConfig: DIAGRAM_MERMAID_CONFIG,
      svgId: diagramSvgId(diagram.name),
    });
    const svg = new DOMParser().parseFromString(
      new TextDecoder().decode(data),
      "image/svg+xml"
    ).documentElement;
    const file = path.join(directory, diagramFileName(diagram.name));
    await writeFile(
      file,
      JSON.stringify(convertDiagramSvg(svg, diagram.source))
    );
    console.log(`drew ${diagramFileName(diagram.name)}`);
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
