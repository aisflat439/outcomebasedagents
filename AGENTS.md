# AGENTS.md

We build like scientists: every change starts as a prediction, and we run an experiment to see if it held.

What we're building, and why: [docs/why.md](docs/why.md).

Building UI for the marketing site? Read [docs/design.md](docs/design.md) first.

## How we work

1. Work starts from a GitHub issue. No issue, no work.
2. One issue, one PR. The PR says `Closes #N`.
3. Run the issue's experiment before asking for a merge. Post the result on the PR: did the prediction hold? If the experiment gives a fresh agent only one file, copy that file to an empty folder first. Agent harnesses load `AGENTS.md` automatically, which spoils the result.
4. If it failed, stop and tell a human. Question the choice behind the work; don't just patch until it passes.
5. If it succeeded, move on to what the issue says comes next.

## Writing an issue

More depth, with good and bad examples: [docs/issues.md](docs/issues.md).

Every issue has these six parts:

```
**Outcome:** What we want to be true.
**Prediction:** What we expect to observe if this works.
**Experiment:** How we check.
**When:** When we run the experiment.
**If it fails:** What we do, and which choice we question.
**If it succeeds:** What comes next.
```

Keep issues small:

- One change. If the outcome needs the word "and," split it.
- The experiment is as small as the change. Something you can run right away, in minutes: one command, or one question to a fresh agent. No studies, no control groups, no scoring.
- Only the six parts. No scope sections, checklists, or extra headings.

Example:

```
**Outcome:** A fresh clone installs cleanly with pnpm.
**Prediction:** `pnpm install` on a fresh clone exits 0 with no errors or version warnings.
**Experiment:** Clone the repo into a new folder and run `pnpm install`.
**When:** Immediately, before merge.
**If it fails:** Alert a human and question the choice. Should we be using pnpm? Is this really a monorepo?
**If it succeeds:** Move on to the next issue.
```

## Repo

- `apps/`: things that run
- `packages/`: shared code
- Setup: `pnpm install` (Node 22, pnpm via `packageManager`)
