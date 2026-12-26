# Rapid-roll performance — 2026-12-25

The author observed lag when holding Enter to roll, and approved noteworthy
performance savings (including keeping oversized repetend evidence out of the
initial DOM). The scope is presentation/evidence only: no new roll mode,
throttling, changed RNG, badge qualification, EP, discovery, or reveal policy.

## Causes and changes

- **Hidden Collection:** every instant roll called `render()` twice; each
  invocation created and parsed the complete Collection even when Classic was
  visible. It also happened on each animated reveal group. Now render the
  Collection only when its page is active, clear its cards on leaving, and
  reconstruct on entry from the same current/pending-visible discovery state.
  Search, sort, examples, single-badge deep links, and Lab isolation are retained.
  Refresh final-roll odds inside the actual result, not all hidden cards.
- **Full Reptend Prime:** the predicate already proves period p−1. Render
  only min(60, p−1) leading digits by default. The existing disclosure now
  generates the exact full block on its first opening, and reuses it while
  that card remains present. Closing or rolling again does not eagerly
  generate another block. On-demand million-digit display may still be slow;
  the default roll does not pay that cost.
- **Repdigit Factor (Any Length):** the old evidence loop tried nine
  digits at each length up to n+6 even when the least witness had hundreds
  of thousands of digits. For digit d, let m=n/gcd(n,d). The repeated d
  number of length k is d(10^k−1)/9. It is divisible by n exactly when
  10^k≡1 mod 9m. Skip infeasible digits (9m not coprime to 10); otherwise
  reduce Euler's totient by its prime divisors to get the exact multiplicative
  order. As in the old enumeration, minimize k then d. The order is at most
  m because the coprime affine map r↦10r+1 mod m permutes m remainders
  and returns to zero; thus the former n+6 bound does not exclude a witness.
  The short (≤6) badge retains the simple loop, and zero retains its
  original explanation. All arithmetic is exact within the roll universe
  (modulus <9 million; modular products <81 trillion, below 2^53).

## Verification and measurement

- `node tools/test-repdigit-evidence.mjs`: exhaustive independent shortest
  witness and eligibility agreement for all 999,999 positive rolls, using an
  independent totient/order sieve; old iterative parity for 1–4,000 and
  selected large inputs, plus zero and decimal prefixes.
- `tools/test-roll-performance-browser.mjs`: actual local Chromium, dark
  narrow (360 px) and light wide (1024 px). Actual repeated Enter keydown
  (20 rolls), default zero Collection cards on Classic, navigation and
  secret discovery, Lab isolation, 97 complete repeating block against an
  independent long-division implementation, 999983 default omission and
  full on-demand 999,982-digit generation in wide view (prefix, suffix,
  exact period), pending reveal/skip and odds settings, search, reload, reset,
  no page errors. No user save touched.
- Simulated records, all authored levels, deduction puzzles, existing and
  new secret badges, roll surprises and percentile regression tests passed.
  Updated tests now inspect Collection after navigating there rather than
  requiring a hidden collection to be rendered.
- Benchmark uses actual Chromium, same local server and viewport, same
  20 warm-up + 140 deterministic uniform rolls + 16 large prime stress
  rolls, instant reveal, elapsed synchronous click handler plus forced
  result layout. It is a synthetic machine-specific benchmark, not a
  guarantee of a device's keyboard repeat rate. Compare exact saved state
  (EP, discoveries, rolls, records) after all 176 rolls. Reproduce with
  `BASE_HTML=/path/to/pinned-v64-index.html CHROMIUM_EXECUTABLE=/path/to/chromium
  node tools/test-roll-performance-browser.mjs` (installed Playwright and
  Chromium).

Final paired run (milliseconds, lower is better):

| 140 uniform / 16 stress rolls | Previous | Optimized |
|---|---:|---:|
| Uniform mean | 105.55 | 18.39 |
| Uniform p95 | 173.0 | 35.7 |
| Stress mean | 136.84 | 18.87 |
| Stress p95 | 292.3 | 31.1 |
| Hidden Collection writes (uniform sample) | 280 | 0 |
| Hidden Collection descendant count | 6,243 | 0 |
| Maximum stress result HTML characters | 1,044,807 | 47,397 |

Exact save parity after all 176 rolls (9,610,808 EP, including record and
discovery maps) passed. An earlier separate run measured uniform mean
90.74→16.97 ms and p95 158.5→28.0 ms. These numbers include layout and
vary by machine; slow outliers can still occur. The presentation rebind
selected only the ten cap guards, changed zero scores, reused all twelve
score shards, and retained the version-64 histogram, cutoffs and top rolls.
