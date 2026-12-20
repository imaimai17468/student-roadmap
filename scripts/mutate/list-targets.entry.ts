#!/usr/bin/env bun

/**
 * ```
 * bun scripts/mutate/list-targets.entry.ts   # one mutated file per line
 * ```
 *
 * Prints the tracked files `mutation-targets.ts` picks, so a job that splits
 * the mutants across runners lists the same files `bun run mutate` runs.
 */

import { execFileSync } from "node:child_process";
import { mutationTargets } from "./mutation-targets.ts";

const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
  encoding: "utf-8",
}).trim();

const tracked = execFileSync("git", ["ls-files", "-z"], {
  cwd: root,
  encoding: "utf-8",
})
  .split("\0")
  .filter((file) => file !== "");

console.log(mutationTargets(tracked).join("\n"));
