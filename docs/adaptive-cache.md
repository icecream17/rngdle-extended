# Adaptive qualification cache

Developer tooling only; the game and its browser storage are unchanged.

Run from the repository root with Node.js 18+:
```sh
node tools/test-adaptive-cache.mjs
node tools/calibrate.mjs --cache-only
node tools/calibrate.mjs
```

The first command tests encoding, the second builds the 33 selected entries, and the third loads or builds them and computes fresh scores and counts for all million rolls. Use --rebuild to force regeneration or --verify-cache to compare every loaded membership to its original predicate. --cache-dir PATH chooses a separate directory. Generated files are ignored by Git. Each badge has its own .bin and .json files. The 33 payloads total 771255 bytes (three dense bitsets and 30 sorted 24-bit lists); no compression library is needed.

Integrity: SHA-256 of payload, format, universe, ID, source signature, count, shape, sorted uniqueness and zero padding are checked. A missing, damaged or stale entry is rebuilt. Scoring-only edits and baked count/cutoff edits preserve the cache. Qualification-source edits conservatively invalidate all entries, because a shared helper or captured closure can affect several badges. Per-badge dependency tracking is a possible future improvement; function strings alone are not safe fingerprints. Never run two cache writers against the same directory simultaneously.

Calibration accumulates exact badge counts and scores using baked EP first; if any count differs, it repeats scoring with the corrected EP. It checks strict implications on every roll and compares sampled cached hits to uncached predicates. It uses the existing reference scorer, not the experimental faster kernel. Produces scores.f64le and report.json; it does not bake automatically.

Validation: all 33 predicates evaluated across the full million rolls using the committed codec, all counts matched PRECALC, every decoded membership matched the generated lists. Forty synthetic encoding round trips (including inverse and empty/full cases) passed in the connector JS runtime. Mock filesystem checks verified reuse, single-entry corruption rebuild and qualification-source invalidation. Node filesystem integration and full calibration have not yet been run. The actual cache files are generated locally, not tracked. See the randomized profile for measured performance.
