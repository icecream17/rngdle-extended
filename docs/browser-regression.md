# Browser checks still open

The author reported all items in the [archived v29 checklist](browser-regression-v29.md) resolved on 2026-12-16. Its historical EP examples are retired. The checks below concern later changes. Use an isolated save and record the tested commit, browser, theme and viewport.

## Personal records

- Open Achievements → Personal records on a narrow screen. Confirm both lists fit, including six-digit rolls, long EP totals and roll ordinals.
- Load a top-only save. Check that the lower list begins with the next Classic roll. Verify different tracking ages, quiet first 99 rolls, placement at 100, the previous record duration, and no replay after reload.
- Verify notices appear after the reveal, below any Cursed card. Check skip, rapid rerolls and achievement toasts. Confirm no notice on a tie that misses tenth place.

## Discovery and reveal

- Use an isolated save to check old discoveries, search and locked filters, simultaneous discoveries, and the ordinary completion denominator. Confirm Lab never records discoveries or rolls.
- Inspect the color mapping of scrambled 12 · 10 · 11 versus 10 · 11 · 12, Cyclic rotations, both fang pairs, and light/dark contrast on a narrow screen.
- Check normal, adaptive, instant, reduced motion and skip paths, Cursed cards, achievement toast timing, reload mid-reveal, reset, tie order, overflow of the tenth entry and historical values across score changes.
- Check deployed Pages independently of repository verification. The local Chromium launcher lacked its executable during these checks.


## v56 Classic and Collatz

- Compare 837799, 12345, 1 and 0 in Standard. Check progressive suspense, skip midway, reduced motion, and return to normal speed after a nonzero. Inspect both signs on placement notices.
- On narrow screens check the champion chart peak and 508 marker, nested coverage, and the zero-step first record without an empty graph.

## v57 evidence

- In both themes compare 101112, 91011 and 121011. Verify hue separation, unchanged hue within each term and stable scrambled-to-sorted correspondence. Compare 117733 and 123321 for independent groups and symmetry.
- Expand Bit on 0 and 1 and Single Digit on 5. Confirm coverage explanations and zero EP for covered discoveries.
- On 1 check “Covers Odd via Star Number” and “Covers Feather via Single Digit” in Classic and Lab. Verify that short explanations including Feather begin beneath EP even on wide screens, and that longer paths wrap on mobile.

## v57 quality-of-life browser checks (open)

- At 320–440px, all Collection Example buttons remain in the EP/odds column; metadata wraps below both columns. Check discovered/locked/secret rows, longest descriptions, standalone/series headings, sort and match counts.
- Classic and Lab show the same exact rank for the same credited EP (minimum ties and high/low/median); details count lower/equal/higher. Check initial fetch, simultaneous preview/roll, slow/offline data, changing views and rolling again; no late response overwrites a newer result.
- Deep link and back/forward; grouped pasted integers, failed validation leaving explicit old result, Clear, badge examples and personal record inspection. No Lab save mutation.
- Settings navigation, reveal speed persistence and exact odds on existing result cards, reset confirmation/red style; preferences survive reset. Narrow nav and keyboard focus.

## Authored chapter and mathematical evidence

- On narrow and wide screens in both themes: navigate Levels → level → previous/next/all; try hints, reveal, retry, completed IDs and reset. Check choice/rule definitions and that Classic/random activity progress is untouched. Observe real players' comprehension and appreciation separately.
- Compare actual colors and glyph alignment for mirrored strobogrammatics, graph points, Scramble and numeric-term gradients. Inspect Self-Expression in Lab for 127, 3864 and 24576: unary minus immediately precedes the operand, while binary subtraction has a space on each side. Check long evidence wrapping and keyboard/touch controls. Mock DOM regressions are not visual verification.

## Orange ordered-term evidence follow-up (2026-12-26)

The author liked the purple Even Spacing ramp but found orange Three
Consecutive Numbers too subtle. The three-stop orange RMS OKLab border/fill
step was 0.071 light / 0.058 dark, versus purple 0.096 / 0.075. Broadening only
the orange hue path from −45° to −80° keeps its rarity-colored first stop,
but gives orange → rose → pink-violet as the sequence advances. New separation
is 0.109 / 0.083 (54% / 43% greater); even four-stop orange exceeds the
corresponding purple ramp. No scoring, witness or purple palette changes.
`tools/test-records.mjs` checks relative separation, 120 ramps, minimum text
and border contrast, and rank/diagram consistency.
`tools/test-consecutive-color-browser.mjs` tested actual 101112 and 121011 Lab
cards in Chromium 158 at 360px dark and 1024px light: each term keeps its
color, sorted scrambled evidence agrees, no horizontal document overflow
or page errors. Screenshots of the orange ascending cards were visually
inspected. User feedback on the revised colors is still welcome.

### Follow-up: exact gradient construction and dark-mode limitation

The original per-rarity hue directions were introduced for mirror evidence
in [the hue-gradient change](https://github.com/icecream17/rngdle-extended/commit/a8ddb9b9589c8475236de9a6e8ea08934a4363a77e1c74bd609754663f690aa1)
as `[55,65,-85,-65,-45,-55]` degrees; the historical record does not show a
numerical optimization of those endpoint angles. The
[December 19 experiment](https://github.com/icecream17/rngdle-extended/commit/7605bb0626a29ae4572d409211a6416069c09f2cb2258bac4974284c73e0afe9)
and [approved v59 design](gameplay-depth-ideas.md#v59-perceptual-ordered-evidence-gradients--approved-and-implemented)
document the subsequent fifth-preview choice: retain the rarity anchor and
hue direction; move OKLCH lightness by −0.06 in light / +0.06 in dark;
increase requested chroma by 15% (tier 0 uses +0.08 instead); limit chroma
via 24 iterations of bisection at fixed lightness/hue in the sRGB gamut,
with a 2% endpoint margin; mix the accent into the actual card in sRGB at
23%→33%. To equalize stops, sample the six-dimensional joint border/fill
OKLab path at 257 positions. Use bisection to find equal adjacent **chord**
lengths with fixed endpoints (22 outer / 20 inner iterations), using
sqrt((border distance² + fill distance²)/2). Final colors are rounded
to 8-bit sRGB. This is a model of color distance, not a calibrated
psychophysical measurement. On December 26 the orange hue sweep alone
was widened from −45° to −80° in both themes.

Author feedback: the new light-mode orange path basically succeeds but
dark mode still feels unequal. The actual rounded sRGB three-stop colors
and component OKLab distances (approximately) are:

| Theme | Border colors | Fill colors | Border steps | Fill steps | Joint RMS steps |
|---|---|---|---|---|---|
| light | #e8590c, #df3a7d, #b43dc7 | #fad9c7, #f6c8da, #e6bfed | .1424, .1465 | .0584, .0475 | .1088, .1089 |
| dark | #ff922b, #fe9a98, #fea1e4 | #533c29, #5d4347, #694c66 | .1048, .1025 | .0509, .0566 | .0824, .0828 |

The dark border's chroma dips 0.169→0.120→0.137 (light: 0.192→0.206→0.221).
The fixed increasing lightness path drives warm/red intermediate colors
against the gamut boundary, so its middle looks relatively pale; equal
joint distances do not guarantee equal apparent hue/chroma shifts or equal
fill differences. Test a dark-specific path before replacing anything.
For example, retaining the same first anchor but reducing dark orange
lightness by 0.04 toward the endpoint and sweeping hue −100° yields
#ff922b → #fe799c → #d678f3, chroma 0.169→0.165→0.194, equal unrounded
joint steps ≈0.11257, minimum border/card contrast 5.94:1 and text/fill
7.47:1 for one through ten stops. This is a numerical **candidate only**,
not visually approved, and reverses the original lightness direction.
A less disruptive constant-lightness/−90° candidate also merits
comparison. Keep light mode and purple unchanged unless separately
reviewed; no runtime or score changes in this audit.

### Approved dark-orange refinement (2026-12-26)

Compared dark-mode 3-, 4- and 6-stop evidence chips in Chromium at their
actual size: old +0.06/−80°, constant-lightness/−90°, and −0.02, −0.04,
−0.05 and −0.06/−100° variants alongside the unchanged purple reference.
The constant-lightness candidate was better but still lost appreciable
middle chroma. The selected **−0.05 lightness / −100° hue** path gives
a distinct rose midpoint and violet endpoint without the pale middle,
and is a one-tier, one-theme exception. It keeps the original first
anchor, tint progression, gamut-safe chroma limit and equal-chord
solver. Despite the slightly darker border, the card-mixed fills brighten
monotonically for the three-stop example.

| Dark orange, 3 stops | Border colors | Fill colors | Border chroma | Joint RMS steps (rounded) |
|---|---|---|---|---|
| Previous | #ff922b, #fe9a98, #fea1e4 | #533c29, #5d4347, #694c66 | .1686, .1203, .1373 | .0824, .0828 |
| Selected | #ff922b, #fe769a, #d274ef | #533c29, #5f3a48, #5b3d6a | .1686, .1685, .1943 | .11430, .11398 |

Actual rounded fill-only steps ≈.0582/.0566. Across the 1–10 stop dark
orange ramps the worst unrounded step spread is 0.0062%, minimum
text/fill contrast 7.58:1 and border/card 5.67:1. The 110 other
tier/theme/count combinations are exactly unchanged from the prior
source, including purple and light orange; all scoring source sections
are byte-identical. These distances and contrast checks are numerical
models, not substitutes for the author's visual judgment.

The records suite pins the three-stop palettes, chroma retention, fill
lightness, rounded steps and all 120 existing gamut/contrast checks.
The real-browser consecutive evidence test additionally checks the
computed display colors for the 101112 card in dark and light themes,
stable order-to-color mapping and mobile layout.

## Mobile Classic totals (2026-12-30)

The fixed three-card row at phone widths left too little room for accumulated
EP, rolls and the `discovered / total` badge count. In real Chromium 158 at
320px, a seeded valid save displayed 99,999,999 EP, 999 rolls and 199 / 515
badges; the old card widths were 126/75/75px (rounded), breaking the badge
count and label across lines. At widths ≤520px, EP now has a compact full-width
row, with Rolls and Badges found sharing the second row. The layout tracks
are determined by the viewport, not the values. The regular 3-column desktop
header is unchanged. Long safe integers may wrap inside a card rather than
clip or overflow it; no values are abbreviated.

`tools/test-mobile-stats-browser.mjs` exercised 320/360/390px dark and light,
plus 1000px light. Reported-size and larger valid counts (up to 98,765,432,109
EP and 1,234,567 rolls) stay on single lines, with no card/viewport overflow.
A controlled real roll (123456) verifies the exact EP/discovery update and
999 → 1,000 rolls without shifting the cards or top of the roll panel. The
largest safe integer also remains fully visible, wrapping only when needed.
Initial save bytes are untouched; reloads retain full values and the actual
roll persists the correct save. At 320px the new cards measure 292/143/143px;
the stats height is 120.39px versus the old wrapped 118.78px. At 390px the
height is 120.39px versus 90.78px, a deliberate fixed second row rather than
value-dependent wrapping. At 1000px the cards retain equal 225px widths and
68.39px height. Screenshots of mobile and desktop headers were inspected.
This is presentation-only; no scoring, records, save schema or badge changes.

## Census and Sum of First Cubes (2026-12-31)

`tools/test-census-browser.mjs` passed real Chromium at 320px dark and
1000px light against the staged v68 game. It tested both Census witnesses
for 43, the sum-of-two-nonnegative-squares distinction at 216341, the cube
sum identity and its covered Square explanation at 36, the empty sum at
0, and the absence of the rejected 8192 Census candidate. Collection
deep links and the paying example work. Lab and Collection leave the
save untouched; controlled Classic rolls of 750604 and 36 award exact
EP and discoveries (including covered Square), persist after reload,
and cause no page overflow or browser errors. This is automated
integration validation, not human playtesting.

## Locale-sensitive numeric presentation (2026-12-31)

EP, roll counts, aggregate discovery counts, odds and inclusive score
percentiles use the browser's locale and retain exact numeric precision.
Presentation math (fixed decimal measurements such as HSL lightness) has
explicit precision. The roll itself, digit-pattern evidence, mathematical
operands, URL/DOM identifiers and serialized values remain plain ASCII
decimal strings. Census evidence keeps the count visibly identical to the
roll. Static badge bounds and Info example roll identities have no grouping.
Info formats EP quantities when JavaScript is available; the no-script
fallback is ungrouped decimal text, not a US-specific convention.

Lab accepts plain ASCII integers in all locales, native decimal digits,
and correctly grouped locale integers, including Indian grouping and
French spaces. Former conventional comma/space groups are accepted where
they do not conflict with the locale's own separator or decimal mark.
Fractions, malformed grouping, scientific notation, signs and values
outside the roll universe are rejected. English text remains English.

`tools/test-number-formatting.mjs` verifies exact formatting and parsing in
en-US, de-DE, fr-FR, hi-IN and ar-EG. The actual Chromium test
`tools/test-number-formatting-browser.mjs` exercises all five browser locales
at phone widths (plus desktop German), including the exact 0.0001-percent
badge probability, Census evidence, percentile comparison, localized Info,
ASCII URLs/rolls, valid and invalid Lab input, non-mutating preview, and
exact Classic save updates. An eight-digit total and larger 11-digit total
plus seven-digit roll count remain readable without mobile stats movement.
Bidi text is evaluated by occupied lines, not merely by the number of
text rectangles. No scoring, probability, qualification, coverage,
version, histogram or score shard changes were made.
