# Microwave Hub Agent Guide

## Scope

These instructions apply at the hub level in `/Users/microwavedev/workspace/microwave-hub`.

This repository is a coordination repo. Most implementation work belongs in submodules, not in the hub root.

Keep this file hub-specific and reasonably short. Put general agent behavior in [portable-agent-instructions.md](/Users/microwavedev/workspace/microwave-hub/portable-agent-instructions.md), and put product-specific workflow details in the nearest submodule-local `AGENTS.md` or `CLAUDE.md`.

## UI tasks, including small proposals

Follow the [UI guide](docs/agent-playbook/ui-design-review.md) for any interface change or review, even one label. Independent reviewers record unaided first impressions before receiving guidance or expected behavior.

1. Run `npm run task:context -- <repo>` first. Then run `npm run ui:context -- <topic>` and check local product decisions. Choose settings, navigation, forms, help, layout or mocks.
2. Before returning even a proposal, run `npm run ui:review -- <topic>`. Check the rendered flow when available. Report local decisions and observations with evidence or explicit gaps.

Run each UI command in its own tool call. Read its full short output without head, tail or other filters. If truncated, rerun it separately.

## Instruction Order

Use this precedence when working from the hub:

1. Follow the active user request first.
2. Read [portable-agent-instructions.md](/Users/microwavedev/workspace/microwave-hub/portable-agent-instructions.md) for cross-repo defaults.
3. Use this file for hub routing, safety, and pointer-update rules.
4. After entering a submodule, the nearest repo-local instructions become the source of truth for that repo:
   - `AGENTS.md` if present
   - otherwise `CLAUDE.md` or other repo-local workflow docs

If instructions conflict, prefer the nearest in-scope repo-local file rather than trying to blend incompatible workflows.

## Fast Start

For CV, interview preparation, career knowledge or LinkedIn outreach, use the optional standalone project in `career-workspace/`. Run `npm run task:context -- --skip-pull career-workspace` and follow its local instructions. For its nested CLI use `career-workspace/career-agent`. See [optional repositories](SUBMODULES.md#optional-repositories). Keep all personal materials out of the hub.

For “подготовь посты” without another platform or task in context, and for Twitter/X queue preparation (“подготовь твиттер”, “подготовь очередь к ручной публикации”, “подготовь посты в X”), use `$prepare-twitter-posts` when available. Follow [manual Twitter preparation](docs/agent-playbook/twitter-manual.md) even if the skill is unavailable. Default to preparation when publication intent is ambiguous. Stop at **Awaiting manual publication**. Never claim, send, engage or confirm on the owner's behalf during preparation.

For a direct request to publish on Twitter/X (for example “запости в твиттер”, “выложи картинки в X”, “опубликуй в Твиттере” or “post to Twitter”), run the [Twitter browser playbook](docs/agent-playbook/twitter-browser.md) from this hub. Read it before taking a job or acting on X. A quoted example, setup request, question, preview or negation does not authorize publication or engagement. Keep narrower requests such as “без лайков и ответов” in scope.

For non-trivial work and even small UI tasks:

0. If the user says "production image-description queue", "image-description queue", or "image description subagents", route directly to `artist-helper` and run `npm run task:context -- artist-helper`. After that, read only `artist-helper/AGENTS.md` if the queue workflow is not already in context, then run the production wrapper it names. Do not read `portable-agent-instructions.md`, `SUBMODULES.md`, `package.json`, README files, run `npm run find:repos`, broad `rg`, or other routing probes for that workflow; `artist-helper/AGENTS.md` and the generated queue JSON are the sources of truth.
0. If the user says "production Threads post suggestions queue", "Threads post suggestions queue", or the exact prompt "Run the production Threads post suggestions queue for this week; follow the repo queue instructions, open the local review page, and hand off QA counts.", route directly to `artist-helper` and run `npm run task:context -- artist-helper`. After that, read only `artist-helper/AGENTS.md` if the manual publish queue workflow is not already in context, then follow its Manual Publish Queue Flow. Do not read `portable-agent-instructions.md`, `SUBMODULES.md`, `package.json`, README files, run `npm run find:repos`, broad `rg`, or other routing probes for that workflow.
1. Once you know which repo, run `npm run task:context -- <repo>` first. It bundles the safety scan, the manifest entry, and the repo-local instructions into one call. Do not re-read `AGENTS.md`, `portable-agent-instructions.md`, or `SUBMODULES.md` if they are already in your startup context — query the in-context copy first.
2. Route the request with [SUBMODULES.md](/Users/microwavedev/workspace/microwave-hub/SUBMODULES.md). If the keywords don't match, use `npm run find:repos -- <pattern>` instead of a hub-wide `rg .` — it scopes to known repo roots and avoids dumping unrelated submodule output into context.
3. Open the target repo's local instructions before editing. The manifest entry's `localInstructions` field gives the exact path.
4. Prefer hub helper aliases from [package.json](/Users/microwavedev/workspace/microwave-hub/package.json) instead of rebuilding workflows manually.

Other preferred commands:

- `npm run repo:context -- <repo>` for read-only repo context (no sync)
- `npm run status:all` before broad edits, multi-repo work, or sync-heavy work
- `npm run worktree:safety` before risky Git operations
- `npm run pending:prs` and `npm run prepare:pointers -- <repo>` before deciding whether a hub pointer update is safe

Do not read every submodule doc up front. Route first, then load only the repo instructions that are actually in scope.

## Hub Boundaries

- Do not make product changes in the hub root when the real implementation belongs in a submodule.
- Keep hub changes focused on:
  - submodule pointers
  - hub-level documentation
  - coordination scripts
  - shared metadata that truly belongs to the parent repo
- Before committing or pushing, verify whether the intended Git target is the hub or a submodule.
- Hub-root changes must be committed and pushed on `main` only. Do not push hub documentation, helper, metadata, or submodule-pointer changes to task or `codex/*` branches; switch to `main` or use a clean `main` worktree before committing them.
- When submodule work is required, commit inside the submodule first. Update the hub pointer only after the desired submodule commit exists.
- For `psycho-game`, work and push directly on `dev` without topic branches or pull requests. The owner alone merges into `main`. Track the pushed `dev` commit in the hub.
- Branch hygiene: if the active branch name does not describe the current task, branch fresh from base (`<scope>/<short-task-slug>`) before editing. Do not piggyback an unrelated fix onto a stale topic branch — the branch name should let a future agent grep the right work.

## Multi-Repo Rules

- If the request is ambiguous, use [SUBMODULES.md](/Users/microwavedev/workspace/microwave-hub/SUBMODULES.md) to disambiguate before editing.
- Prefer [submodules.manifest.json](/Users/microwavedev/workspace/microwave-hub/submodules.manifest.json) over ad hoc discovery for branch policy, install commands, and validation commands.
- If more than one repo is involved, state the intended dependency order before editing and update dependency repos first.
- Respect manifest dependencies when sequencing work. In particular:
  - `app-master` before `beauty-bot` and `geesome-locals` for shared scenario or React mock changes. For mock-first application development follow [React mocks](docs/agent-playbook/react-mocks.md). Follow the [scenario playbook](docs/agent-playbook/llm-scenarios.md) and run `npm run verify:app-master`.
  - `geesome-libs` before `geesome-ui` or `geesome-node`
  - `geesome-ui` before `geesome-node` when both are involved

## Verification And Handoff

- Use manifest-defined verification commands when they fit the task.
- For doc-only or hub-only metadata changes, prefer the cheapest relevant validation and say what was not run.
- Before handoff, confirm that the files changed in the repo you intended to modify.
- If a fix touched files inside a submodule, commit them on the active branch before reporting the work as fixed. A diff that exists only in the working tree is a partial handoff.
- Commit and push by default without asking first (see the Commit And Push Rules in [portable-agent-instructions.md](/Users/microwavedev/workspace/microwave-hub/portable-agent-instructions.md)). Once a submodule change is on its base branch, updating the hub pointer is a normal commit-and-push, not a deferred manual step — stage only the affected pointer and push `main`.
- Never merge a pull request. Merging is reserved for the user; agents must stop after pushing, opening or updating the PR, checking readiness, and handing off its URL.
- Before pointer updates, verify the submodule is on the expected branch and commit, not just that the hub diff looks small.

## Instruction Maintenance

- Keep hub and repo-local instruction files aligned with real commands and workflows.
- When helper aliases, base branches, install commands, or verification commands change, update the relevant instruction files in the same task or commit when practical.
- Prefer short updates to stale detail. If a rule becomes repo-local or product-specific, move it closer to the affected submodule instead of growing the hub file.

## Task-Specific Playbooks

When the active request matches one of the patterns below, load and follow the linked playbook in addition to the hub rules above. Treat the playbook as the source of truth for that task shape.

- **New React application or interactive prototype from a brief** — for “сначала хочу посмотреть моки”, “сделай макеты по описанию проекта”, “создай React-моки” or “create a React prototype from a brief”, run `npm run task:context -- app-master` first. Use [React mocks](docs/agent-playbook/react-mocks.md) and [App Master from a brief](app-master/playbooks/from-brief.md). Start with shared views, synthetic adapters and Review Studio. Hand off a runnable review artifact before implementing live services unless the user specifies another sequence. Preserve an explicit owner decision for the reviewed scope. Agents cannot approve on the owner's behalf.
- **Orchestration across sessions** — when the user asks to delegate a plan, coordinate new sessions or supervise execution through completion, follow [the orchestration playbook](docs/agent-playbook/orchestration.md). Keep the original agent responsible for integration and verification.
- **Agent log analysis** — when the user asks to analyze, review, or extract findings from agent chat logs, rollout JSONL files, agent-viewer exports, CI-agent traces, or workflow transcripts (including requests phrased as "what should we improve in the agent flow", "where did the agent waste time", "find regressions in this rollout"), follow [AGENT_LOG_ANALYSIS_RULES.md](/Users/microwavedev/workspace/microwave-hub/AGENT_LOG_ANALYSIS_RULES.md). Read it before producing the analysis and use its required output shape unless the user explicitly asks for a narrower report.

## Hub Helpers

- [bash/lib.sh](/Users/microwavedev/workspace/microwave-hub/bash/lib.sh): shared helper functions used by hub scripts.
- [bash/status-all.sh](/Users/microwavedev/workspace/microwave-hub/bash/status-all.sh): show branch, SHA, and dirty state for the hub and every submodule.
- [bash/check-worktree-safety.sh](/Users/microwavedev/workspace/microwave-hub/bash/check-worktree-safety.sh): fail fast when a repo is dirty or on detached HEAD before risky workflow steps.
- [bash/repo-context.sh](/Users/microwavedev/workspace/microwave-hub/bash/repo-context.sh): print branch, worktree, instructions, and manifest-defined commands for a repo.
- [bash/task-context.sh](/Users/microwavedev/workspace/microwave-hub/bash/task-context.sh): optional start-of-task sync plus safety scan and repo context.
- [bash/find-in-repos.sh](/Users/microwavedev/workspace/microwave-hub/bash/find-in-repos.sh): cross-repo content or filename search using `rg`.
- [bash/pending-prs.sh](/Users/microwavedev/workspace/microwave-hub/bash/pending-prs.sh): report submodules currently on non-base branches.
- [bash/prepare-pointer-updates.sh](/Users/microwavedev/workspace/microwave-hub/bash/prepare-pointer-updates.sh): read-only check for whether a repo is clean, on base, and synced to the currently known local `origin/<base>` ref for pointer updates.
- [bash/gh-safe.sh](/Users/microwavedev/workspace/microwave-hub/bash/gh-safe.sh): wrapper around `gh` for issue/PR create/edit commands; validates Markdown bodies and can check live issue/PR bodies.
- [bash/shrink-screenshots.sh](/Users/microwavedev/workspace/microwave-hub/bash/shrink-screenshots.sh): downscale screenshots to fit the many-image request dimension cap (2000px) before reading them with the image tool. Originals untouched; outputs ready-to-Read paths on stdout.
- [bash/verify-backpack-core-consumers.sh](/Users/microwavedev/workspace/microwave-hub/bash/verify-backpack-core-consumers.sh): verify the same nested `backpack-game-core` commit across `mushroom-master` and `meat-master`, then run core, Mushroom, and Meat validation gates.
- [bash/verify-helpers.sh](/Users/microwavedev/workspace/microwave-hub/bash/verify-helpers.sh): smoke-check the hub helper layer.
- [docs/agent-playbook/hub-git-workflow.md](/Users/microwavedev/workspace/microwave-hub/docs/agent-playbook/hub-git-workflow.md): detailed hub and submodule Git rules that do not belong in startup context.
- [docs/agent-playbook/hub-helper-usage.md](/Users/microwavedev/workspace/microwave-hub/docs/agent-playbook/hub-helper-usage.md): quick examples for the hub helper commands.
- [docs/agent-playbook/hub-helpers-reference.md](/Users/microwavedev/workspace/microwave-hub/docs/agent-playbook/hub-helpers-reference.md): design guidance for future helper expansion, not executable source of truth.
- [AGENT_LOG_ANALYSIS_RULES.md](/Users/microwavedev/workspace/microwave-hub/AGENT_LOG_ANALYSIS_RULES.md): rules and report template for analyzing agent logs, rollouts, and transcripts; load when the request matches the Agent log analysis playbook above.

## Current Submodules

- `ai-histeria`
- `app-master`
- `psycho-game`
- `geesome-node`
- `geesome-locals`
- `geesome-libs`
- `geesome-artist`
- `geesome-ui`
- `blog-master`
- `mushroom-master`
- `meat-master`
- `microwave-girls`
- `artist-helper`
- `microwave-travel`
- `agent-viewer`
- `apidoc-template`
- `apidoc-plugin-ts`
- `beauty-bot`
- `igame-app`
- `micro-memora`
- `micro-trainer`
