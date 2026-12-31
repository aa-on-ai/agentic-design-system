<p align="center">
  <img src="./demos/public/brand/ads-mark.png" width="88" alt="Agentic Design System mark">
</p>

<h1 align="center">Agentic Design System</h1>

<p align="center"><strong>A design practice for coding agents.</strong></p>

<p align="center">
  <a href="https://agentic-design-system.vercel.app">Live workshop</a>
  | <a href="./docs/INSTALL.md">Install ADS</a>
  | <a href="./PHILOSOPHY.md">How it works</a>
  | <a href="./docs/README.md">Documentation</a>
</p>

<p align="center">
  <a href="https://agentic-design-system.vercel.app">
    <img src="./demos/public/hero/graphite-rose-atelier.webp" alt="Three Ember characters working together at a design workbench">
  </a>
</p>

Coding agents can make a screen quickly. Agentic Design System helps them understand the product, choose an appropriate approach, inspect the rendered result, and revise before calling the work done.

ADS is a repo-local skill pack. Your agent does the work; you keep the final say. It is not a hosted design agent, a component library, or a UI generator.

## Does it make better screens?

Not clearly, with a current model.

When I started ADS in early 2026, coding agents made generic screens and skipped basics like empty and error states. In my first small test, with GPT-5.4 and three briefs, the ADS version scored higher every time. Part of that score came from ADS's own checks.

I kept updating it as new models came out, and tested it again in December 2026 with a current Claude model: 24 briefs, 288 builds, with ADS always on or not installed. AI judges compared them blind and picked the ADS version 54% of the time, too close to call. ADS builds cost about 36% more. No person has judged those pages.

The test also showed ADS pages were plainer and rarely loaded a real typeface, so I rewrote that guidance.

My read is that current models now do much of what I used to have to spell out. So I no longer keep ADS on by default, and I'd suggest the same: **call it when you want it**, for example to review a screen.

## Start with one screen

### 1. Install ADS

From the project where your agent works (needs Node.js 22.20 or newer):

```bash
npx skills add aa-on-ai/agentic-design-system --agent claude-code --copy --yes
```

Using another agent? Swap `claude-code` for its installer ID:

| Agent | Installer ID | Project destination |
|---|---|---|
| Claude Code | `claude-code` | `.claude/skills/` |
| Codex | `codex` | `.agents/skills/` |
| Cursor | `cursor` | `.agents/skills/` |
| OpenClaw | `openclaw` | `skills/` |
| Hermes | `hermes-agent` | `.hermes/skills/` |

The installer copies the eleven skills and writes `skills-lock.json`. It does not edit `AGENTS.md`, `CLAUDE.md`, Cursor rules, or other project instructions. Check it worked with `npx skills list --agent claude-code --json` (same installer ID), which should list eleven skills. The [installation guide](./docs/INSTALL.md) covers verification, activation, updates, a no-CLI fallback, and a [review checklist](./docs/INSTALL.md#before-you-install-for-reviewers) for teams that vet tools first.

Hermes requires one additional native activation step from a Git checkout: run
`hermes skills trust`, then start a fresh Hermes session inside that repository. The
`hermes-agent` value above is the skills installer ID; `hermes` is the native runtime command.

### 2. Set up screenshots once

ADS proves its work with real browser captures. From the same project:

```bash
node .claude/skills/design-review/scripts/setup-capture.mjs --check
```

If anything is missing, run it again without `--check`. It adds `playwright` and
`@axe-core/playwright` as dev dependencies with npm and downloads Chromium (about 700 MB of disk). Use your agent's skill folder from the table above.

### 3. Give your agent a real product task

Start a new agent session so it picks up the skills, then say who the screen is for:

```text
Use the agentic-design-system skill. Our account settings page is for
small-business owners who need to update billing and add teammates without calling support. Make saving and validation
clear for them. Keep our components and visual identity, and show me the
working result on desktop and mobile.
```

The orchestrator starts from that user and job, preserves the requested product, routes only the
relevant guidance, and requires evidence that supports the actual completion claim. You get back
the working change, screenshots of what was checked, and a verdict of `ready`, `needs repair`, or
`blocked`. For substantial design handoffs, Ember reads that evidence and presents the scoped
verdict by default, including what still needs your judgment.

## The practice

```text
understand → choose → work → prove → decide
```

| Stage | What ADS establishes |
|---|---|
| Understand | The user job, exact surface, baseline, desired direction, output, and coverage |
| Choose | Explore, build, or review, plus only the specialists the task needs |
| Work | One coherent implementation or review pass that preserves what already works |
| Prove | Task-relevant rendered states, breakpoints, interactions, accessibility, and screenshots |
| Decide | A scoped `ready`, `needs repair`, or `blocked` verdict, with remaining judgment explicit |

The report is part of the product. Source checks help, but “looks good” is not evidence.

## What is included

The [`agentic-design-system`](./skills/agentic-design-system) skill routes the task and loads only the support the task needs.

[`ember`](./skills/ember) reads completed evidence for substantial design handoffs and presents a
concise review. It is not a second execution loop, independent reviewer, or repair agent.

### Core practice

- [`design-review`](./skills/design-review) reviews product fit, hierarchy, accessibility, and rendered quality.
- [`ux-baseline-check`](./skills/ux-baseline-check) covers loading, empty, error, interaction, responsive, and edge states.
- [`ui-polish-pass`](./skills/ui-polish-pass) finishes spacing, alignment, typography, controls, and interaction details.

### Scoped specialists

- [`agent-friendly-design`](./skills/agent-friendly-design) covers semantic and machine-readable interfaces.
- [`visual-reference-calibration`](./skills/visual-reference-calibration) interprets supplied visual references.
- [`design-variations`](./skills/design-variations) explores genuinely unresolved directions.
- [`web-animation-design`](./skills/web-animation-design) handles motion, easing, gestures, and interruption.
- [`whimsical-design`](./skills/whimsical-design) and [`world-build`](./skills/world-build) add personality or atmosphere only when the brief calls for them.

Creative skills are not a default styling layer. Their trigger rules determine when they belong.

## Evidence, not ceremony

ADS can capture requested states and breakpoints, run deterministic browser checks, and keep review findings tied to the rendered artifact.

Browser dependencies are installed into the consumer project, not bundled with the skills. After
installing ADS, follow the [browser runtime setup](./docs/INSTALL.md#prepare-rendered-review-once-per-consumer-project).
Then capture from the consumer project:

```bash
node .claude/skills/design-review/scripts/capture.mjs "<running-route-url>" \
  --states default \
  --out evidence/<task>
```

That path matches the Claude Code example above. Use `.agents/skills/`, `skills/`, or
`.hermes/skills/` for the other installer targets.

`--states loading,empty,error` works only when the page shows each state at `<url>#state=<name>`.
Most apps don't, so capture `default` and reach other states through real interactions or fixtures,
or add `#state=` handling to a local preview. Capture reports any state it could not render.

The rendered gate checks serious accessibility violations, overflow, missing landmarks, state semantics, layout shift, undersized touch targets, and whether requested states actually rendered. Structural checks do not decide taste; unresolved visual judgment remains human judgment.

See the [worked three-pass example](./docs/loop-demo/README.md), where the same screen moved from 12 serious accessibility violations and 114 undersized touch targets to zero of each before the final verdict.

## Find your way around

| I want to… | Start here |
|---|---|
| Install the skill pack | [Install ADS](./docs/INSTALL.md) |
| Understand the design philosophy | [Philosophy](./PHILOSOPHY.md) |
| Understand the scoped design loop | [Agentic Design System skill](./skills/agentic-design-system/SKILL.md) |
| Read evidence with Ember | [Ember skill](./skills/ember/SKILL.md) |
| Run or extend checks | [Testing guide](./testing/README.md) |
| Work on the public workshop | [Workshop app](./demos/README.md) |
| Use the local MCP server | [ads-mcp package](./packages/ads-mcp/README.md) |
| Browse release and historical material | [Documentation index](./docs/README.md) |

## Local MCP server

The independently runnable [`ads-mcp`](./packages/ads-mcp/README.md) package exposes the ADS evidence spine as three local stdio tools: `ads_render`, `ads_evaluate`, and `ads_trace`.

```bash
npx --yes ads-mcp@0.3.1 setup
npx --yes ads-mcp@0.3.1 --root /absolute/path/to/project
```

It confines project files and run artifacts to the configured root and uses provider-neutral command adapters for optional visual judgment. Its MCP Registry name is `io.github.aa-on-ai/agentic-design-system`.

## Repository map

```text
skills/        installable skills and rendered checks
workflows/     focused design and review runbooks
templates/     outcome, reference, evidence, and report shapes
presets/       starter baselines for common product types
testing/       install, behavior, evidence, and regression checks
packages/      independently runnable integrations, including ads-mcp
demos/         the public workshop and product examples
docs/          current guides, release notes, and maintained evidence
```

Superseded evaluations, implementation diaries, and unused explorations are preserved in [Git history](https://github.com/aa-on-ai/agentic-design-system/tree/652abef05fd507bc21ef0ef4c2ff7c8a7fa60589). The current tree keeps supported guides and evidence referenced by the site or verification tools.

## Verify a source checkout

```bash
npm ci
npm run playwright:install
npm run release:check
```

The release check validates metadata, installs a clean copy for all five supported agent targets,
and exercises the package's render-authority, evidence, structured-finding, and evaluation-loop
contracts.

The public workshop is a separate Next.js app:

```bash
npm --prefix demos ci
npm --prefix demos run dev
```

## Limits

- Agents still need real product context.
- File placement does not prove runtime discovery or skill selection.
- Structural checks cannot decide whether a visual direction is tasteful.
- Without a configured visual judge, evaluation stops for human judgment.
- The grader loop is workflow-driven, not a hosted service.

## Contributing

Recurring anti-patterns, clearer routing rules, and missing verification steps are welcome as focused issues or pull requests. For release mechanics, see [RELEASING.md](./docs/RELEASING.md).

## License

[MIT](./LICENSE)
