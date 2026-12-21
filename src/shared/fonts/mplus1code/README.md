# M PLUS 1 Code

`mplus1code-latin.woff2` is a subset of the M PLUS 1 Code variable web font (`wght` 100–700), version 1.100, by the M+ FONTS Project. It sets the code in lessons, matching the stroke of M PLUS 3, the body face.

- Source: `fonts/MPLUS1Code/webfonts/MPLUS1Code[wght].woff2` in https://github.com/coz-m/MPLUS_FONTS at commit `cd9c28769d9d017126445283df02c2d427d9f63d`
- Source file SHA-256: `830e4c342ffaba36e8d2ad1d3842bf304be7059b10d088a415a68fce01b9d642`
- License: SIL Open Font License 1.1, in `OFL.txt` beside this file. Copyright 2021 The M+ FONTS Project Authors. The subset keeps the source's `name` table, which carries the copyright notice and the license.

The subset holds ASCII, Latin-1, the general punctuation from U+2010 to U+2027 and the four arrows from U+2190 to U+2193, the `unicode-range` of the `@font-face` rule in `mplus1code.css`. Code is written in those characters. A Japanese comment in a code example falls through `--font-mono` to M PLUS 3, so no CJK glyphs are cut from this face. To cut it again from the source file, run fontTools (4.60.1 was used):

```sh
uvx --from 'fonttools[woff]==4.60.1' pyftsubset 'MPLUS1Code[wght].woff2' \
  --unicodes='U+0020-007E,U+00A0-00FF,U+2010-2027,U+2190-2193' --layout-features='*' \
  --name-IDs='*' --name-languages='*' --notdef-outline \
  --drop-tables= --recalc-bounds --flavor=woff2 --output-file=mplus1code-latin.woff2
```
