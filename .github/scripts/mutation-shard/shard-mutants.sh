#!/usr/bin/env bash
# Usage: shard-mutants.sh <shard> <total> <modules-file> [<since-ref>]
#
# Prints the ids of the mutants this shard runs, one per line: the mutants
# `mootant list` finds in the files <modules-file> names, on the lines changed
# since <since-ref> when it is given, picked by their id. An id hashes the
# mutant's code, so a mutant lands in the same shard while other code changes
# and finds its verdict in that shard's cache.
set -euo pipefail

shard="$1"
total="$2"
modules="$3"
since=("${@:4:1}")

list_flags=(--json)
if [ "${#since[@]}" -eq 1 ] && [ -n "${since[0]}" ]; then
  list_flags+=(--since "${since[0]}")
fi

mutants="$(mktemp)"
tr '\n' '\0' < "$modules" | xargs -0 bunx mootant list "${list_flags[@]}" > "$mutants"
jq -r --argjson shard "$shard" --argjson total "$total" \
  '.mutants[] | select((.id | explode | add) % $total == $shard) | .id' "$mutants"
rm -f "$mutants"
