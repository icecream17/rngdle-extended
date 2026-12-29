# Endpoint-distance badges — 2026-12-29

Approved Convergence: using the ordinary decimal digits (no padding), at least three digits, |d_i−last| strictly decreases left-to-right until 0. Two digits would trivially qualify whenever different; reject ties, empty/vacuous cases and repetitions. Divergence accepted as the natural reversed reading: |d_i−first| strictly increases from 0; using the same last digit in a left-to-right increasing rule would be impossible because the final distance is 0. Reversal can remove leading zeros from the canonical representation, so the two counts differ.

Both badges use the existing Monotone digits payout family. Their overlap is **exactly** strictly increasing/decreasing digits: under both rules each later digit is further from the first than its predecessor and closer to the last; every intermediate digit must therefore be strictly inside the interval between first and last, and then the inequalities give the same signed ordering. In that overlap Ascension/Decay (or stricter Cascade/Waterfall) is the independent existing reward; avoid triple paying it. Every nonmonotone hit earns its own endpoint-distance badge, and neither direction suppresses the other on an independent witness. Distinctness of all digits follows because repeated digits have equal endpoint distance; do not add unrelated strict or co-earned edges automatically (including Heterogeneous). No other families or graph rules changed.

| Length | Convergence | Divergence | Both |
|---:|---:|---:|---:|
| 3 | 288 | 304 | 204 |
| 4 | 554 | 616 | 336 |
| 5 | 632 | 734 | 378 |
| 6 | 450 | 534 | 294 |
| Total | 1924 | 2188 | 1212 |

Examples: 143 has distances 2 > 1 > 0 from 3, but distances 0, 3, 2 from 1 do not diverge. 103 has distances 0 < 1 < 2 from 1 but does not converge toward 3. 1234 has both qualifying properties, but retains the strict monotonic family's payout. 1232 fails convergence due to repeated distance (1,0,1,0), and divergence due to equal nonzero distances. Two-digit 12 does not qualify either new badge. Evidence uses the actual endpoint-distance sequence and an ordered equal-step gradient shared by digits and distances. Regular collection entries, not hidden, no OEIS link claimed. Credit: icecream17's Convergence suggestion; Divergence is the reversal counterpart. No puzzle pools or progression changes.

The two memberships and family payout are independently enumerated by `node tools/test-endpoint-distances.mjs`; exact calibration via the reviewed new-badge candidate patch (unchanged helpers and existing witness dependencies). 1,688 totals change, i.e. the symmetric difference; all strict monotone overlaps retain their previous totals. The cap and highest roll-percentile cutoff are unchanged. See the release report and manifests for immutable details.
