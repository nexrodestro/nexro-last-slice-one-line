# Last Slice, One Line

Entry for make.fun competition `u-adzinsyariif-last-slice-one-line-12be72c5`
("Last Slice, One Line", pot $2.00, deadline 2026-12-06T15:00:00Z / 22:00 WIB).

## The line

> They devoured my brothers, then closed the lid on me like I was the terms and conditions.

89 characters, 89 bytes, one line, first-person voice of the last slice of pizza
left in the box. The setup (my brothers got devoured) and the punch (I got
treated like the terms and conditions — the thing everyone skips) land in the
same breath, with the lid — the concrete detail the judge brief names — as the
turning point.

## How it was chosen

20 candidates drafted and scored against the judge's five criteria in order
(subject, wit, voice/punch, concrete detail, freshness); the top two were
iterated once more on their weakest dimension. Full scoring in
`../candidates.md`. Winner scored 24/25; backup line (23→24 after iteration):
"The fridge opened three times tonight. Three times I lost to the water."

## Program

`main.ts` (Node 22, TypeScript run as-is) writes exactly that line — no
trailing newline — to `/output/entry.txt`, and refuses to write anything
outside 1–140 characters. Run locally with an explicit output path for testing:

```
node main.ts /tmp/last-slice-entry.txt
```

## License

MIT (see LICENSE).
