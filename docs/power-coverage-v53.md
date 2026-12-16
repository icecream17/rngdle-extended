# Power of Two Nerf and boundary coverage in v53

The [boundary inventory](oeis-boundary-proposals.md) describes Bit and Homogeneous. The [release report](rank-release-v53-b00a32fe9f0c.json) records calibration. Use the [handoff](developer-handoff.md) for current manifests.

## Why the cutoff is 13

In 0–999999, 3¹² = 531441 fits and 3¹³ = 1594323 does not. For each k from 13 to 19, the only kth powers are 0, 1 and 2ᵏ. Original RNGdle credits include Power of Two, powers 2 through 11, and powers 13, 17 and 19. No badge IDs or credits were removed.

The Power of Two Nerf family contains Power of Two and powers 13–19. The high exponent wins at 2ᵏ. At 0 and 1 the tied high powers resolve to 13th Power by declaration order, which Bit covers. This also covers Power of Two at 1. Lower powers retain their existing exponent-divisibility rules. In particular, both 12th Power and Power of Two can pay at 4096.

A Sum of 18th Powers reward of 50,000,000 would beat both 19th Power and Power of Two at 524288. Putting that sum in the family while retaining the approved equal-sum rule would introduce a cycle. Dropping the rule instead would leave 14th–19th Powers without a scoring roll. Sums therefore remain outside the family.

## How the witnesses work

- At 2ⁿ for n ≥ 4, the maximal equal sum is 2ⁿ⁻¹ + 2ⁿ⁻¹. Its exponent-divisor paths cover all smaller qualifying sums. The sum of cubes also admits 1³ + 1³ at 2. The regression test enumerates positive pairs through exponent 18 and rejects any unequal witness on a power of two. At 1 + 2ᵏ the unequal high sum can still pay.
- Practical follows from binary expansion and covers Even where earned. Byte Boundary covers Full Stack at multiples of 256. The only remaining Full Stack witnesses are 64 and 128.
- For n ≥ 1, φ(2ⁿ) = 2ⁿ⁻¹ is square for odd n. Handle φ(1) = 1 separately.
- Covered badges still propagate their outgoing edges. At 524288 the 19th Power earns 33,333,333 EP and the roll earns 33,339,228 total, down from 88,376,888.

## Verification

The exact incremental scan covered 1,000,000 rolls. All 454 selected rolls received old and new reference and cycle checks, with 7,153 strict checks and 441 changed scores. Removing the Repunit → Repdigit Factor shortcut preserved all twelve shard hashes. Each final patch was decoded and read back at its immutable commit. The complete histogram, cap, cuts and top 100 were verified before staging.

Run `node tools/test-power-boundaries.mjs` for the boundary and power witnesses and the active alternate-path audit of Single Digit, Homogeneous, Repunit, Bit and Power of Two. This is scoped to those sources. Also run the [standard checks](developer-handoff.md). Node 24 passed 48 rank and 174 score checks, adaptive codec and incremental integration tests, all 513 badge examples, puzzle seed checks and seven public rarity examples. The OEIS inventory agrees with all 128 implemented links. Existing OEIS evidence was reused. No browser or Pages deployment verification was performed for this release.
