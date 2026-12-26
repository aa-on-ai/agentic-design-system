# Changelog

All notable changes to Agentic Design System are recorded here.

## [Unreleased]

### Added

- Variations keep runnable alternatives, persist chosen values, and promote real components
  without shipping experimental controls.
- Design review prefers suitable ADS MCP tools when they are available and falls back to the CLI
  capture wrapper; judges can receive labelled baseline and reference images plus hash-checked
  source text.
- `capture.mjs --as <state>` records a page reached through its own URL as a named state.

### Changed

- Foundation v2 never rules yield to a cited project decision or explicit user choice, which is
  reported as a conflict. Accessibility rules, including status readable without color, cannot be
  set aside.
- New products choose one clear color that fits what they are and give it one or two large, meaningful
  places. Restraint no longer reads as no color.
- New utility products load one suitable type family with a system fallback. A system sans stays the
  default only where the product already uses it.
- Font advice no longer contradicts itself. Everyday tools choose a conventional family; expressive work
  chooses a distinctive one.
- The homepage leads with who the work is for, offers one install command per agent, and links to a
  Claude Code-first quick start in `docs/INSTALL.md`.
- Ember's introduction and `PHILOSOPHY.md` describe the current
  `understand → choose → work → prove → decide` loop.

### Fixed

- `capture.mjs` exits on connection failures and HTTP error pages instead of capturing them as
  evidence, and clears stale evidence from its output folder.
- Judge receipts keep unknown usage unknown instead of reporting zero.
- The site uses its canonical domain, has a homepage-style 404, a rebuilt link preview, working
  proof-packet links on `/trace/002`, and readable dark-mode contrast on the proof case.

## [1.4.0] - 2026-09-21

### Added

- Ember as the default evidence-reading voice for substantial ADS design handoffs, with portable
  contracts, examples, source preflight, and Chromium/WebKit regression coverage.
- First-use browser readiness instructions that distinguish installed skill files from a working
  Playwright and Chromium runtime.

### Changed

- Replaced the broad rubric-first entrypoint with the scoped
  `understand → choose → work → prove → decide` loop and task-triggered supporting skills.
- Updated all eleven installable skills to the current scoped guidance and removed personal,
  machine-specific, and repository-only assumptions from the public payload.
- Clarified exact-checkout installation with an explicit branch selection, recorded revision, and
  separate consumer project.

## [1.3.1] - 2026-07-19

### Changed

- Revision prompts now sweep every nearby primary, secondary, toolbar, and inline action after a
  finding-driven repair instead of stopping at the named target.
- Independent regrades now compare state and instructional copy with adjacent actions before
  allowing `satisfied`.

### Fixed

- Read-only, disabled, offline, permission-limited, and destructive states can no longer clear the
  ADS review loop while a contradictory enabled-looking action remains; the conflict becomes a
  major `cues_affordances` finding.

## [1.3.0] - 2026-07-19

### Added

- Prospective decision-provenance dogfood on the public `/trace` page, with verified
  decision → rule → constraint → evidence chains captured from a real build.
- Production rendered-evidence gates for missing `main` landmarks, loading/error live-region
  semantics, and Web Vitals CLS measurements with a default `0.1` threshold.
- Structured diagnostic findings beneath the four ADS rubric scores, with eight fixed categories,
  minor/major/blocker severity, rendered location and evidence, bounded revision instructions,
  and cross-iteration recurrence aggregation.

### Changed

- Missing semantic or CLS measurements now block rendered authority instead of silently passing.
- Grader and run-report templates preserve finding → revision → evidence traceability while
  keeping subjective findings separate from deterministic gates.

## [1.2.0] - 2026-07-17

### Added

- Lightweight decision provenance: pre-run hashes for observed vs. declared skill files, exact
  excerpt/source verification, evidence-linked report enrichment, and a 250ms deterministic
  overhead budget with no added model, browser, or network calls.
- A worked trace inside the existing loop demo and a smoke test that rejects invented excerpts and
  declared-only causal claims.

## [1.1.0] - 2026-07-17

### Added

- Ten installable skills covering orchestration, core review, production, reference, variation,
  personality, atmosphere, and motion workflows.
- Outcome, project identity, reference intake, grader, and run-report templates bundled with the
  installed orchestrator.
- Six runnable workflow runbooks bundled with drift checks against their canonical copies.
- Render-authoritative comparison gates for accessibility, overflow, touch targets, distinct
  states, screenshots, and unresolved judging.
- Clean-project installation matrix for Claude Code, Codex, Cursor, OpenClaw, and Hermes.
- Canonical installation and release guides plus an automated GitHub release gate.

### Fixed

- Added `design-variations` to the Claude plugin manifest and aligned release metadata at v1.1.0.
- Replaced the hard-coded `.agents/skills/` installed-path assumption with paths relative to the
  orchestrator skill, so instructions work across all supported agents.
