# RNGdle+ visual audit and decisions — 2026-12-05

Presentation-only review of v40. The scoring rules, qualification predicates, badge IDs, EP, cap, percentile cutoffs and Classic save key are unchanged.

| ID | Proposal | Decision / status |
|---|---|---|
| A1 | Equilateral triangular dot spacing | Accepted, implemented |
| A2 | Right Angle and Pythagorean Triple triangles | Accepted, implemented |
| A3 | Thin right triangle label/marker changes or exaggerated schematic | Rejected; existing Pythagorean renderer unchanged |
| A4 | Alternating colors for ordinary pentagonal/hexagonal layers | Accepted, implemented |
| A5 | Zero and large figurate diagrams | Accepted; zero displays 0 dots, large outline labeled schematic |
| B1 | Pronic rectangular dots | On hold |
| B2 | Star Number six-point dot arrangement | Accepted, implemented |
| B3 | Tetrahedral triangular layers | Accepted, implemented, including large-number text fallback |
| B4 | Octahedral square layers | Accepted, implemented, including large-number text fallback |
| B5 | Twice Squared proportional square areas | Accepted, implemented |
| C1 | Exact strobogrammatic rotation | Accepted, implemented with keyboard/reduced-motion access |
| C2 | Perpetual Motion directed cycle diagram | On hold |
| C3 | Juggling ball-color clarification/change | Rejected |
| C4 | Binary Echo block separation | Rejected |
| D1 | Complement/Sum Pairs equation | Barely accepted; compact equation only |
| D2 | Polydivisible table | Rejected; added matching prefix/divisor colors to existing equations |
| D3 | Balanced bars | Rejected |
| D4 | Align evidence with actual supersession witness | Accepted, P4; narrow Neighbors implementation complete; broader work pending |
| E1 | Lazy rendering of all covered evidence | Provisionally rejected; lazy Full Reptend expansion only a possible future optimization |
| E2 | Scroll long pattern rows rather than wrap | Accepted; horizontal overflow scrollbar styling and focus on long rows |
| E3 | Non-color group indicators | Accepted, P4; gaps/separators variant rejected; remaining cues pending |

## Geometry implementation

- Triangular points have horizontal spacing s and vertical spacing s√3/2, making all three adjacent distances equal. Both even and odd triangular numbers admit an equilateral arrangement (1 is a single point, 0 is empty). Examples 6, 10, 15, 36. The old row spacing was too tall by about 15.47%.
- Right Angle and Pythagorean Triple use actual splitTriangle witnesses, side lengths to a common scale, and the same colors as the decimal parts; computed hypotenuse for Right Angle uses neutral ink. Leading zeros remain visible in the digit row. Examples 176057 → 176² + 57² = 185², 345 → 3² + 4² = 5². Existing Pythagorean/Primitive Pythagorean SVG left unchanged, including thin triangles; A3 rejected.
- Ordinary pentagonal and hexagonal points are accumulated through nested regular polygon layers sharing a vertex; do not confuse them with centered polygonal numbers. Alternate two palette colors by layer. Examples 12 = 1+4+7; 15 = 1+5+9. Zero shows “0 dots” instead of an outline of a nonempty polygon. One is a single dot.
- Exact small figurate diagrams are drawn only for n ≤ 100. Triangular, pentagonal, hexagonal and star numbers above that threshold show a schematic outline and exact index/dots per side; not every dot is drawn. Star uses a symmetric six-point triangular lattice, with 13 and 37 dots at indices 2 and 3. Tetrahedral shows separate triangular layers and Octahedral separate square layers, labeled by count (20 = 1+3+6+10; 19 = 1+4+9+4+1). For n >100 use the exact layer count, largest or middle layer, and sum with ellipsis, explicitly saying all layers are not drawn. Examples 1540: 20 triangular layers, largest 210; 670: 19 square layers, middle 10×10. Dodecahedral/Icosahedral retain exact index only; avoid misleading solid outlines.
- Twice Squared shows the two positive-square decompositions with a common side-length scale, so areas are proportional to the square values. Example 65 = 1²+8² = 4²+7². The existing equations remain. Not a claim that √65 is an integer hypotenuse.

## Rotation, pattern and arithmetic evidence

- Strobogrammatic uses rotationally symmetric seven-segment-style glyphs for 0, 6, 8, 9; 1 uses a centered vertical segment (ordinary right-aligned seven-segment 1 would not be invariant). The original and rotatable versions are separate; the keyboard-operable native button toggles a persistent 180° state, aria-pressed and a live text status. Reduced motion changes orientation instantly. The glyph SVGs are decorative for assistive technology; the text identifies the original and rotated value. Test 69, 96, 101, 619, 10001, keyboard and reduced motion. No ordinary font glyph rotation used.
- Complement/Sum Pairs: compact sum equation uses the same mirrored position pairs (including a doubled middle digit on odd lengths). Example 123678: 1+8 = 2+7 = 3+6 = 9.
- Polydivisible: retain list of divisions, color corresponding digits and divisor consistent with the prefix's newly admitted digit. For variants 4/5, only the qualified prefix of the roll is highlighted.
- Long digit rows use horizontal overflow instead of arbitrary wrapping; scrollbar is styled and rows longer than eight characters are keyboard-focusable and have a scroll hint for assistive technology. Pentomino and Binary Rainbow bit rows receive the same treatment. OS/browser settings may affect scrollbar persistence. Do not change padding/bit order, grouping or palette.

## D4 — shared supersession witnesses (accepted P4; broader work pending)

The former coverageWhy function was passed only the displayed scoring root, which can conceal the real immediate incoming edge when its source is itself covered. Now pass the actually earned direct incoming edges evaluated with the same coverage rule used for score attribution. This is presentation only; graph and score remain unchanged.

First implemented case: 2 Consecutive Numbers (Contains) → Neighbors. Extract the same two-part witness as the source badge's existing evidence renderer; prefer a pair across the two terms that differs by one, or a pair inside the second term (all-9 carry to 10…0). Include those terms and the carry proof in Why, and use exactly those two digit positions as the covered Neighbors highlight. Example 1314 → 13 and 14; 99100 → 99 and 100, highlight 1 and 0. The actual incoming edge is recognized even when the Contains badge is itself covered by a higher member of its family. Exhaustively checked all 387,897 source rolls: a valid Neighbors pair exists in the displayed witness.

Wider D4 is feasible but requires per-rule review:
- Mirror Bookends → Two Pair: the two distinct endpoint pairs give fixed groups. Almost Echo/Almost Palindrome → Two Pair: group the exactly two distinct matching positions (half or reflected pairs) using the same condition as the edge.
- Pocket Mirror → Two Pair: the displayed pocket can differ from the pocket that activates a witness-dependent edge; select an actual distinct-pair witness when explaining the edge, not just an arbitrary palindrome. For Rhyme the same issue arises if multiple repeated substrings exist.
- A target can receive several direct incoming edges. Use one deterministic valid immediate source that matches the explanation, not a remote scoring root and not a different witness for each colored part. A target with independent witnesses must remain independently inspectable when no edge applies. Do not invent causal examples for broad mathematical implications.
- Use shared pure witness extraction where feasible, with no scoring semantic changes; validate representative positive, negative, covered-source and multiple-witness cases. If touching scoring helpers, follow calibration dependency-review rules rather than assuming presentation-only. Broader witness alignment is not yet implemented beyond Neighbors.

## E3 — selective non-color indicators (accepted P4; not implemented)

Author decision 2026-12-06: D4 and E3 accepted as P4, documentation only for now. No gameplay or visual code changes in this decision pass. Keep the existing rarity-aware palette and highlight style. Avoid global added decoration or a new language of six arbitrary line patterns. Use a second cue only where color expresses a relationship:
- Contiguous terms (Right Angle, Pythagorean Triple, consecutive-number splits, equations): **gaps/extra whitespace or separator variant rejected**. Small labels a/b/c or term numbers when not obvious remain accepted P4; preserve exact digits including leading zeros.
- Noncontiguous pairs (Two Pair, Mirror Bookends, Almost Echo, etc.): matched groups can use the same underline pattern (solid versus double, for two groups), or a small A/B label; accessible text identifies digit positions and the shared value. For 3+ groups, prefer labels instead of a sea of dashed borders.
- Complement and Sum Pairs already gain an equation, making color alone unnecessary. Strobogrammatic has the rotation/text. Binary Rainbow may benefit from a selectable pattern filter or legend with explicit bit patterns, but current hard-split rainbow bands are established and should stay unless explicitly approved.
- A simple optional high-contrast/relationship-cue mode is another possibility, but test mobile density, keyboard focus, color contrast and screen-reader labels before making it a setting. Do not reintroduce rejected Binary Echo separators or alter established matching colors automatically.

## Validation and release

- Syntax check passed; scoring source sections, predicates, families, graph, EP/cap/cutoff rules unchanged.
- 250 independent geometry count checks across indices 1–50; triangular adjacent normalized distance exactly 1. Representative generated HTML checked for zero, exact small and large fallback shapes, split triangles, Twice Squared, strobogrammatic, Complement and Polydivisible.
- 387,897 exhaustive source-witness checks for consecutive-number Neighbors and generated Why verification for 1314, 99100, 999100, 1234, 12.
- Presentation-only rank-cache rebind: 10 cap guards, 20 score comparisons, 438 strict checks, 20 cycle checks, zero changed scores; unchanged score histogram and all 485 counts, cutoffs [3457,12074,23173,48004,82323,349772,25600767], cap 477465312, 100 Transcendant; CALC_VERSION and BAKED_VERSION remain 40. See [rebind report](rank-release-v40-da04fc4a2baf.json).
- Browser verification of the new release, narrow viewport and reduced-motion interaction should be distinguished from generated HTML checks; do not claim full interactive/accessibility regression if it has not been performed.
