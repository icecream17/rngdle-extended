# Next-agent calibration trial — two proposals, not implemented

Current game: v38, 483 badges, exact portable cache in [rank-cache-current.json](rank-cache-current.json). Original percentile policy unchanged. Author requested new badge and likely accepted supersession proposal for another agent to exercise [Calibration change recipes](rank-change-recipes.md). These are proposals only, pending author authorization. Do not publish experimental changes until approval; keep main calibrated.

## 1. Right Angle (suggested stable ID rightangle)

**Predicate:** An even-length decimal roll splits into two equal-width positive integer halves a,b with integer c such that a²+b²=c². The second half may have leading zeros (e.g. 176|057). No zero legs, no padding odd-length rolls. Any 2/4/6-digit roll is eligible. Exact simple predicate:
```js
x=>{if(x.L%2)return false;const k=x.L/2,a=+x.s.slice(0,k),b=+x.s.slice(k);return a>0&&b>0&&Number.isInteger(Math.sqrt(a*a+b*b))}
```
Largest possible squared sum is below 2 million; exact integer square check is safe. Reuse existing helper if appropriate, otherwise keep this local predicate. Standalone family; not the existing Pythagorean badge, which concerns the whole roll as hypotenuse. No automatic edge to/from Pythagorean: the two properties have distinct witnesses. The existing Pythagorean badge overlaps on 1,334 of 1,903 rolls, not all.

Exhaustive range 0..999999: **1,903** qualifying rolls (4 two-digit, 115 four-digit, 1,784 six-digit); prospective EP round(100000000/1903) = 52,549. Of the qualifying rolls under v38, 27 Trash, 803 Common, 451 Uncommon, 307 Rare, 131 Epic, 149 Anomaly, 32 Mythic, 3 Transcendant (check labels against RN when reporting). These are current tiers, not post-addition calibration. Examples:

| Roll | Witness | Current EP | Raw EP after standalone addition (before retiering) |
|---|---|---:|---:|
| 144308 | 144² + 308² = 340² | 2521 | 55070 |
| 175288 | 175² + 288² = 337² | 2470 | 55019 |
| 176057 | 176² + 57² = 185² | 3253 | 55802 |
| 187084 | 187² + 84² = 205² | 3401 | 55950 |
| 465368 | 465² + 368² = 593² | 2810 | 55359 |

All five examples are Trash under the v38 cutoff 3456. Minimal evidence: highlight the two halves and display the single actual equation (optionally a compact right-triangle diagram if separately approved). Negative tests: 12, 123, 120000, 111111. Positive tests: 34, 43, 68, 86, examples above. Check existing evidence helpers and original RNGdle attribution before adding. Not proposed as a replacement for an existing badge.

**Trial:** after approval, independently verify exact count, add stable ID, evidence and a new scoring version on staged source. Follow qualification-change recipe with changed:['rightangle'], reviewQualifications:true; reviewWitnessDependencies:true only after verifying all existing witnesses unchanged. Expect ~1,913 candidates (1,903 qualifying rolls plus ten cap guards), unless conservative witness intersections add more. Check exact recalibration and publish baked source/report/cache pointer together. Do not assume projected EP translates to a particular post-calibration tier; compute actual tiers.

## 2. Automorphic → Trimorphic (strict)

For roll n, let m=10^(decimal digit count). Automorphic means n² ≡ n (mod m). Multiplying by n yields n³ ≡ n² ≡ n (mod m), exactly Trimorphic. This is algebraic strengthening of the same suffix witness, not incidental finite-range overlap. Existing Idempotent covers both 0 and 1; all earned badges propagate outgoing edges even when suppressed. Current exact counts auto=12, trimorphic=61; all twelve Automorphic rolls also earn Trimorphic. Ten currently score Trimorphic: 5, 6, 25, 76, 376, 625, 9376, 90625, 109376, 890625. Each would lose 1,639,344 EP if edge is accepted and no other changes. Verify against current source, check graph cycles and full source-only strict implications. Do not change existing Idempotent edges or generalize to unrelated mirror powers. Negative control: a Trimorphic-only roll remains separately rewarded. No prior explicit rejection found in reviewed guideline/backlog/historical audit; author still decides whether distinct exponent achievements should remain independent.

**Trial:** after approval, add strict auto→trimorphic in SUPERSEDES, reviewGraph:true, changed:[]; preserve count/EP formulas and stable IDs. Use a new version and exact staged release procedure. Expected 18 candidate rolls (twelve source hits plus ten guard rolls, with 0,1,5,6 in both sets), before conservative witness union. With default conservative witness dependency scan, candidates may be larger; after proving all witness conditions/dependencies unchanged, reviewWitnessDependencies:true is appropriate for this strict-edge-only edit. Validate counts, strict subset, top scores, rarity and save compatibility. Do not make either trial until authorized.

## Why these are useful as a documentation test
One is a real addition that changes counts and scores, the other a tiny strict-edge update that preserves counts. Each exercises the existing portable histogram, staged atomic release, and handoff from the verified v38 manifest, without needing Actions or a cold million-score rebuild. Prefer separate releases for diagnostic clarity unless author requests batching. No new game badge/edge from these proposals has been committed.
