# M PLUS 3

These files are subsets of the M PLUS 3 variable web font (`wght` 100–900), version 0.001, by the M+ FONTS Project.

- Source: `fonts/MPLUS3/webfonts/MPLUS3[wght].woff2` in https://github.com/coz-m/MPLUS_FONTS at commit `966becc3173bc1287d41131fcea426b2b9573380`
- Source file SHA-256: `dc4cff0f8f4a6c5ed091ce8eceaeb09b7a7e6115ab353d8bb0c63d3474b5dabb`
- License: SIL Open Font License 1.1, in `OFL.txt` beside this file. Copyright 2021 The M+ FONTS Project Authors. Every subset keeps the source's `name` table, which carries the copyright notice and the license.

Each `mplus3-<slice>.woff2` holds the characters the `unicode-range` of its `@font-face` rule in `mplus3.css` lists. The slices follow the ones Google Fonts serves Noto Sans JP in: each Google slice's range was intersected with the characters M PLUS 3 covers, and the 22 characters no Google slice names went into `mplus3-rest.woff2`. The slice numbers are Google's, and `mplus3-119.woff2`, which holds the kana and the Japanese punctuation, is the one every page preloads.

To cut one slice again from the source file, pass that rule's `unicode-range` to fontTools (4.60.1 was used), keeping every table, layout feature and name record. The result matches the committed file in every table but the modification time in `head`.

```sh
uvx --from 'fonttools[woff]==4.60.1' pyftsubset 'MPLUS3[wght].woff2' \
  --unicodes='<the unicode-range>' --layout-features='*' \
  --name-IDs='*' --name-languages='*' --notdef-outline \
  --drop-tables= --recalc-bounds --flavor=woff2 --output-file=mplus3-<slice>.woff2
```
