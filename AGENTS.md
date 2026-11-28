# AGENTS.md

We build like scientists: every change starts as a prediction, and we run an experiment to see if it held.

## How we work

1. Work starts from a GitHub issue. No issue, no work.
2. One issue, one PR. The PR says `Closes #N`.
3. Run the issue's experiment before asking for a merge. Post the result on the PR: did the prediction hold?
4. If it failed, stop and tell a human. Question the choice behind the work; don't just patch until it passes.
5. If it succeeded, move on to what the issue says comes next.

## Writing an issue

Every issue has these six parts:

```
**Outcome:** What we want to be true.
**Prediction:** What we expect to observe if this works.
**Experiment:** How we check.
**When:** When we run the experiment.
**If it fails:** What we do, and which choice we question.
**If it succeeds:** What comes next.
```

Keep issues small: one change. If the outcome needs the word "and," split it.

## Repo

- `apps/`: things that run
- `packages/`: shared code
- Setup: `pnpm install` (Node 22, pnpm via `packageManager`)
