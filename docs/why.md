# What we're building, and why

## The problem

Most of our checks happen after the work. A CI run says "you did this, and the tests passed." That tells you the code does what the code says. It doesn't tell you whether the change did what you wanted it to do.

We're moving so fast that we skip the step that comes first: deciding, before we build, what outcome we want and how we'll know we got it. If you don't write down your prediction before an experiment, you lie to yourself afterward.

## What we're building

An agent that brings the scientific method to every change.

When work starts, such as a ticket, a pull request, or a blog post, the agent makes sure it has:

- **Outcome:** what we want to be true
- **Prediction:** what we expect to observe if it works
- **Experiment:** how we'll check
- **When:** when we'll run the check
- **If it fails:** what we'll do, and which choice we'll question
- **If it succeeds:** what comes next

If the work already describes these, the agent uses them. If not, it proposes them and a human confirms or skips. Then it runs the experiment at the right time and reports the result back where the work happened.

## How it fits in

- The agent reads the tools you already use: GitHub, Linear, analytics, Search Console, and more. You give it read access; it figures out how to check.
- Humans make the judgment calls. The agent does everything else.
- It's open source under MIT. Run it yourself, or use our hosted version.

## How we build it

We build this repo the same way. Every change starts as an issue with the six parts, and every PR reports whether its prediction held. See [issues.md](issues.md).
