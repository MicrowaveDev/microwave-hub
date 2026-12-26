# Portable Agent Instructions

Keep this file short enough to stay reliable as startup context. Put repo-specific details in repo-local `AGENTS.md` / `CLAUDE.md`, and put hub workflow details in supplemental docs.

Supplemental docs:

- [docs/agent-playbook/hub-git-workflow.md](/Users/microwavedev/workspace/microwave-hub/docs/agent-playbook/hub-git-workflow.md)
- [submodules.manifest.json](/Users/microwavedev/workspace/microwave-hub/submodules.manifest.json)

## Startup

- Start each non-trivial task with a preflight:
  - identify the target repo
  - read the nearest local instruction file in scope
  - check whether the repo already has helper scripts or documented commands for the workflow you need
- In the hub, use [SUBMODULES.md](/Users/microwavedev/workspace/microwave-hub/SUBMODULES.md) for routing and [submodules.manifest.json](/Users/microwavedev/workspace/microwave-hub/submodules.manifest.json) for machine-readable branch, install, and verification metadata.
- Prefer hub helper aliases from [package.json](/Users/microwavedev/workspace/microwave-hub/package.json) for recurring hub workflows instead of reconstructing them manually.
- Before deciding that a pointer update is safe, use the read-only hub helpers first: `npm run pending:prs` and `npm run prepare:pointers -- <repo>`.
- Parent or hub instructions set defaults. Once inside a repo, the nearest repo-local instructions override the hub for that scope.
- Before broad edits, multi-repo work, or sync-heavy work, check whether the workspace is already dirty.

## Planning

- Freeze the source of truth before implementation: user requirements, acceptance criteria, constraints, non-goals, and open assumptions.
- When the user asks to make, write, or prepare a plan, create or update a durable Markdown plan file in the target repo unless they explicitly ask for a chat-only plan. Put a table of contents near the top.
- Make every plan ready for sub-agent execution: split the work into independent workstreams, name which workstreams can run in parallel, and specify each workstream's inputs, outputs, write scope, dependencies, completion criteria, and verification. Keep the original agent responsible for coordination, integration, and final handoff.
- During plan execution, original agents and sub-agents must update the plan file with implementation notes as they learn: related findings, decisions, evidence, potential issues to solve, and backlog tasks for adjacent improvements. Do not leave important discoveries only in chat or ephemeral logs.
- When implementing any feature or fix, use this delivery flow unless the user explicitly overrides it: create or find the tracking issue first; if no suitable issue exists, create one with a clear description and acceptance criteria; implement the change; update any relevant plan, TODO, README, or docs to reflect the completed or changed scope; commit with the issue reference and a closing keyword such as `Closes #123`; open a PR that references the issue and includes a short description of the implementation and verification.
- Prefer `gh` for GitHub issue and PR work when it is installed. Start with `gh auth status`; on macOS, `gh` may store tokens in the keyring, so if sandboxed `gh auth status` reports an invalid token after the user has logged in, retry `gh auth status` or `gh api user --jq '.login'` with escalation before deciding auth is broken. For agent-created issue or PR bodies, use the hub wrapper instead of raw body-posting commands: `npm run gh:safe -- issue create ... --body-file <markdown-file>`, `npm run gh:safe -- pr create ... --body-file <markdown-file>`, or `npm run github:body:check -- --repo OWNER/REPO --issue 123`. The wrapper rejects literal escaped newline text such as `\n`; do not pass multiline Markdown through normal quoted strings. Use real Markdown files, stdin, or shell ANSI-C quoting only when unavoidable, then validate the live issue/PR after creation or edit. If `gh` is unavailable or unauthenticated after the keyring/escalation check and no connector can create issues/PRs, ask the user for the issue number or for permission to continue with a partial local implementation.
- Keep user requirements, agent assumptions, and implementation choices visibly separate. Do not let assumptions silently replace the requested architecture.
- If the user specified how the result should be produced, treat that process description as part of the spec, not as optional flavor.
- If you want to substitute a simpler mechanism for the requested one, call out the deviation and get explicit approval first.
- If a request contains sequencing words such as `first`, `after`, `from`, `using`, `based on`, `through`, or `instead of`, treat them as potential architectural constraints and validate them during planning.

## Verification

- Before summarizing behavior, inspect the affected code or docs directly. Do not infer final behavior from filenames, issue titles, or diff size.
- Prefer cheap executable validation over advisory wording. If a rule matters, back it with a script, test, lint rule, or validator when practical.
- For multi-stage workflows, validate after each meaningful stage instead of only at the end.
- Do not report work complete unless the required artifacts exist, the relevant validation has run, and the claimed status matches the files on disk.
- Before handoff, do a final alignment pass against the original request and call out any remaining drift, open assumptions, or partial completion.

## Code Quality

- Use `data-testid` for E2E selectors.
- For UI design, implementation and review, use the [UI design and review guide](docs/agent-playbook/ui-design-review.md) when available. Before layout, identify the user's next action and the result it promises. Inspect the implemented states and transitions, including what must stay stable, and report unverified behavior.
- When removing or replacing a feature, scan for dead code and stale references in tests, CSS, locale keys, and helper functions.
- Before reading E2E screenshots or other large captures with the image tool, downscale them with `npm run shrink:screenshots -- <path>` (or call `bash/shrink-screenshots.sh` directly). The many-image request cap is 2000px on the longest edge; reading raw captures eventually trips it and forces a new session. The helper prints the shrunk paths to stdout, ready to feed straight into Read calls.

## Commit And Push Rules

- Commit messages should describe the problem solved or artifact updated.
- Pull request titles should describe the change directly. Do not prefix PR titles with `[codex]`, `[Claude]`, `[AI]`, or any similar agent/tool/authorship marker.
- **No AI attribution, ever.** Use the repository's configured Git author only. Never add `Co-authored-by: Claude`, `Co-authored-by: AI`, `Generated-by`, `Authored-by Claude`, or any similar trailer or prose, and never mention Claude, Codex, AI, LLMs, or generated authorship in the message body.
- The harness or an IDE may auto-append an attribution trailer that you did not write. This rule overrides that default. Enforce it: always pass an explicit `-m` message, and after every commit run `git log -1 --format='%an <%ae>%n%b'` to confirm no forbidden trailer leaked in. If one did, immediately `git commit --amend` to strip it before pushing.
- **Push by default — do not ask first.** After committing intended work, push it in the same flow without waiting for a separate confirmation. This applies to normal repo commits, per-submodule commits, and hub submodule-pointer updates alike. The earlier "pointer updates are a separate manual step" caution is superseded: once a submodule change is on its base branch, update the hub pointer and push it as one normal commit-and-push.
- **Never merge a pull request.** PR merges are user-only actions. Agents may create or update a PR, inspect its checks and reviews, and report whether it appears ready, but must always hand the PR URL to the user for the final merge. This prohibition applies even when the user asks to implement a task "until done," asks for end-to-end delivery, or has previously allowed an agent to merge. Only a new instruction that explicitly changes this governing policy may permit agent merges; a request to merge an individual PR does not override it.
- Push only the intended branch. Stage only the files for the task at hand; never sweep in unrelated dirty submodule pointers or working-tree changes. Report the commit hash or compare link after the push.
- When the Git target is the hub root, commit and push hub-root changes only on `main`. If the active hub checkout is on a task branch or has unrelated dirty submodule pointers, use a clean `main` worktree for the hub commit instead of pushing a non-`main` hub branch.
- Still pause and ask before rewriting shared history: do not amend, rebase, squash, or force-push a branch that is already pushed or has an open PR unless the user explicitly asks to rewrite it or the repo workflow requires it. The push-by-default rule covers new commits, not history rewrites. (Amending to strip an accidental attribution trailer before the first push of that commit is fine.)

## Authored Vs Generated

- When a folder mixes generated evidence with human-authored outputs:
  - generated evidence may be refreshed
  - authored outputs must be preserved unless the user asked to rewrite them
  - stale scaffolding in authored files should be replaced, not edited around
- In authored reports or plans, describe workflows, modules, routes, tests, and decisions before listing files or diff volume.

## Multi-Agent Work

- Prefer separate passes or agents for distinct stages such as implementation, evidence generation, review, and sign-off.
- For delegated work, define allowed inputs, allowed outputs, forbidden edits, and completion conditions explicitly.
- Keep write scope narrow and durable artifacts separate when multiple agents or long workflows are involved.
- Only one agent should own the final push and user merge handoff. Sub-agents must never merge PRs.

## Efficiency

- Batch read-only exploration. Prefer one aggregated search or one helper command over many serial one-off reads.
- Before rebuilding a Git, status, validation, or release workflow manually, check whether the repo already provides a helper command or script.
- Prefer repository-provided helper commands for recurring workflows.
- Before invoking `npx <tool>` or rebuilding a command from configs, scan `package.json` scripts for a matching wrapper. Wrappers encode port, config, and seed setup that raw invocations skip; running the raw form usually surfaces the missing pieces only as errors.
- Narrow searches by what the previous one found. When a `rg` pass identifies the right file or symbol, the next pass should look inside it (or its imports), not widen the OR pattern across the repo.
- Avoid blind mass refreshes such as broad reformatting or regeneration when another agent may be active in the same area.

## Git Safety

- Keep temporary worktrees and build outputs in a task-specific scratch directory outside the user's project list. Record which paths the task created. At handoff remove those no longer needed, including after a cancelled task, once their contents are safe. Check for active users, Git changes, untracked and ignored data, nested repositories, dependent links and commits without a surviving ref. Preserve anything unique. Remove clean linked worktrees with `git worktree remove`, children first, without force. Keep branches. Report anything retained and why.

- Respect the repo's documented branch model. Do not invent a default branch naming scheme when the repo already defines one.
- If pull, rebase, or push fails, do not stop at the first error by default. Protect local work, fetch, apply the documented sync flow, resolve conflicts, and retry.
- Never use destructive cleanup commands such as `git reset --hard`, `git checkout --`, `git restore`, or `git clean` unless the user explicitly asked for them.
- Before committing or pushing, verify which repo and branch you are in. In nested repos, do not assume the last directory change still points at the intended Git target.

## Reviews

- After implementation, self-review for:
  - cross-boundary impact
  - security
  - correctness and edge cases
  - performance
  - UX impact
  - code quality and duplication
  - dead code cleanup
- When the user asks whether a PR is "ready for merge", treat it as a semantic production-readiness review, not just a GitHub status check. Inspect the PR diff/commits and answer whether the changes are internally consistent and safe for users upgrading from the previous version. Include migration/runtime compatibility, existing-data behavior, rollout order, rollback or repair needs, required tests/checks, and user-visible breakage risk. GitHub mergeability, draft state, reviews, and CI are supporting facts, not the whole answer. If you cannot establish upgrade safety from the available code and validation, say it is not ready or only conditionally ready and name the remaining evidence needed.
- If the user asks whether an approach is best practice, recommended, standard, or current guidance, verify it with current research rather than relying on memory alone.
- When the user asks to review screenshots, E2E tests, or user flows (any phrasing — "review the e2e", "check the screenshots", "audit the flow"), the load-bearing question is always **whether each screenshot actually represents what its flow step description promises** — not merely whether a capture exists. For every flow step that cites a screenshot path, verify four axes before reporting coverage as adequate:
  1. **File existence at the cited path** — if the flow doc points at one folder/state but the spec writes to another, flag the drift; the doc and the spec are out of sync.
  2. **Manifest metadata matches flow promise** — the capture's `description` (or equivalent metadata) must paraphrase what the flow step says should be visually true. Null or generic descriptions make the artifact unusable for agent-driven review — treat those as unmapped captures.
  3. **Rendered content matches description** — open the image and verify the described elements are actually present. Description-vs-reality mismatches usually trace to broken test seeding (wrong role for admin endpoints, server-side defaults overriding payload, missing publish/consent step) — fix the seeding, do not reword the description to hide the gap.
  4. **Viewport coverage** — every responsive contract in the flow step must have all required viewports captured, not just the defaults of whichever helper was used.
- When flow doc and UI truly diverge, record the delta in the description itself so a future reader can resolve it (widen the component or trim the flow spec). Silent rewrites that paper over the gap destroy the signal.
