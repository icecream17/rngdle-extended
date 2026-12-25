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

## Chapter 1 refinement — real-browser regression (2026-12-25)

The optional `node tools/test-games-browser.mjs` runs against the actual local `index.html` via a loopback server rather than a mock DOM. Executed in headless Chromium 158.0.8127.0 with Playwright at 320, 390 and 1280 CSS pixels in both light and dark themes, isolated contexts with seeded nonempty Classic/random saves and reduced motion. All six flows passed: keyboard focus, partial digits, invalid/leading-zero entries, mixed clue states and clearing stale feedback, two hints, solve/reveal/retry, all nine implication examples, wrong-choice counterexamples, bonus, next/back, reload/reset, no Classic/random save mutation, no document-wide horizontal overflow, and no page exceptions. Screenshots of the implication level were visually reviewed at 320 dark and 1280 light. Browser executable was provided by an isolated npm Chromium package, not a repository dependency. Does not verify iOS Safari, real touch, screen-reader announcements, deployed Pages, unrelated older browser checklist items, or human enjoyment.
