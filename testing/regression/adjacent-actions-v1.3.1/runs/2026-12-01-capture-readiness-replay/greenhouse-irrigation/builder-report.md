# Capture-readiness replay: greenhouse-irrigation

Claude Code (cloud session) replayed this case after the skill change on branch
`showtime/capture-readiness`. The orchestrator's Prove step and design-review now run
`setup-capture.mjs --check` before the first CLI capture, report a missing prerequisite instead
of substituting an ad-hoc browser script, and name any alternate capture route with the checks it
skipped. No generation, scoring or capture code changed.

The artifact is reused unchanged from `2026-11-25-showtime-capture-replay` (byte-identical `artifact/index.html`); it was not
newly generated under the revised guidance. All four states at both breakpoints were recaptured
with the CLI route (`run-capture.mjs`) after the readiness check passed.

Equivalence with the prior capture: 8/8 render signatures, 8/8 rendered text samples and 8/8
screenshots match byte for byte, and every gate matches. See `../replay-equality.json`.

The prior independent grade is reused on the basis of that equality and this case was not
regraded. This verifies that the capture route and its output are preserved, not fresh agent
generation. The behavior the change targets (a fresh install without capture setup) is checked
separately in `docs/run-reports/2026-12-01-claude-code-first-use/`.
