# How we write issues

Every change starts as a prediction. The issue is where we write it down, before the work, so we can't fool ourselves afterward.

## The six parts

```
**Outcome:** What we want to be true.
**Prediction:** What we expect to observe if this works.
**Experiment:** How we check.
**When:** When we run the experiment.
**If it fails:** What we do, and which choice we question.
**If it succeeds:** What comes next.
```

Only these six parts, in this order. No scope sections, checklists, estimates, or extra headings.

### Outcome

The state of the world we want, in one sentence.

- Good: "A fresh clone installs cleanly with pnpm."
- Bad: "Set up pnpm, TypeScript, lint, and CI." That's a task list, not an outcome, and it's four changes.

### Prediction

What we'll observe if the outcome is true. Specific enough that it can clearly fail.

- Good: "`pnpm install` on a fresh clone exits 0 with no errors or version warnings."
- Bad: "Install works well." Nothing could prove that wrong.

### Experiment

How we check the prediction. As small as the change: one command, or one question to a fresh agent. Run in minutes.

- Good: "Clone the repo into a new folder and run `pnpm install`."
- Bad: "Run five tasks through ten agents and score them blind." That's a study, not a check.

### When

When the experiment runs. For now that's almost always "Immediately, before merge."

Don't predict things that can't be measured yet. "In 30 days, every PR passes CI" means nothing when there's no app and no PRs. Write that issue later, when it can be checked.

### If it fails

Stop and alert a human. Then name the choice to question, not just the bug to patch.

- Good: "Alert a human and question the choice. Should we be using pnpm? Is this really a monorepo?"
- Bad: "Fix it and try again." That's how you patch until it passes and learn nothing.

### If it succeeds

The concrete next step.

- Good: "Move on to #2."
- Bad: "Continue improving."

## Keep it small

One change per issue. If the outcome needs the word "and," split it into two issues.

## Example

```
**Outcome:** A fresh clone installs cleanly with pnpm.
**Prediction:** `pnpm install` on a fresh clone exits 0 with no errors or version warnings.
**Experiment:** Clone the repo into a new folder and run `pnpm install`.
**When:** Immediately, before merge.
**If it fails:** Alert a human and question the choice. Should we be using pnpm? Is this really a monorepo?
**If it succeeds:** Move on to the next issue.
```
