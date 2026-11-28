# SolveLang Recipes Proof Fixture

Dedicated fixture for the Recipes Stage 1 license-headers proof.
Seeded ground truth (header template in .github/solvelang-recipes.json):
- verified: src/compliant-a.js, src/compliant-b.js, src/compliant-shebang.js (3)
- failed: src/missing-a.js, src/missing-b.js (missing), src/stale.js (wrong header) (3)
- unverified: src/broken.js (invalid UTF-8) (1)
- not scanned: assets/logo.bin (binary, extension excluded), README.md (extension excluded)
