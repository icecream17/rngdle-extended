# Randomized v28 qualification benchmark

Supersedes the fixed-stride v28 profile. One pseudorandom integer per disjoint equal-width stratum, seeded Mulberry32 and Fisher–Yates shuffle, three distinct seeds. 497 predicates individually timed on 16000 rolls/trial. Fresh contexts for cold, production-order prepopulated contexts for warm. Context creation excluded from individual timing. Full qualification passes include context construction. Date.now millisecond timing in connector JS runtime, not Node/browser. Individual timings are not additive marginal costs.

Sample-only exploratory group timings (10000 rolls, three trials, rotated variant order) are in JSON; these use sample membership lists and thus do not measure full-size lookup cost. Small-group results noisy.

Full-cache benchmark: 33 unique predicates evaluated over all million rolls; counts equal PRECALC, all encoded memberships compared to their generated lists at every roll. Build time 77746 ms, excluding encoding/checking. All cache substitutions preserve aggregate earned-hit counts on each randomized trial. Lookup uses three-byte sorted indices (or complement) and binary search, or one-bit dense membership; no general-purpose compression. Full qualification passes on 16000 randomized rolls/trial, three trials with rotated order. No production scorer, disk loading, or table initialization timed. Cache arrays were temporary, not committed. 

| Group | Bytes | Full pass median ms | Cached median ms |
|---|---:|---:|---:|
| partitions | 50778 | 3957 | 3412 |
| rare | 4059 | 3957 | 3392 |
| top25 | 768804 | 3957 | 2780 |
| combined | 771255 | 3957 | 2809 |

Results favor a small rare-predicate cache first, and a separate shared partition group. Larger top25 cache is faster in this test, but not a final selection. Exact cache encoding verification uses the same predicate-generated lists, not an independent mathematical proof. Full calibration remains deferred. Node reproduction script has not been run in Node; benchmark code executed in connector runtime.
