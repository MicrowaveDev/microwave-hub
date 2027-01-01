# Coordinating work across sessions

Use this playbook for an explicit request to delegate implementation, run a plan across sessions, or supervise it through completion. The original agent owns the outcome, decisions, integration, verification and handoff. Respect the requested scope. A request for an audit or plan alone does not authorize implementation.

[Plan](#plan) · [Dispatch](#dispatch) · [Supervise](#supervise) · [Review and integrate](#review-and-integrate) · [Metered work](#metered-work) · [Handoff](#handoff)

## Plan

1. Follow the [hub routing rules](../../AGENTS.md) and the nearest product instructions. Capture the base branch, SHA, existing edits, local commits, dependencies, applicable validation commands and publication constraints. Check shared resources such as ports, databases and private stores before parallel work.
2. Keep one durable Markdown plan in the owning repo. Record the user's goal, acceptance criteria, exclusions, decisions, unresolved product choices and starting evidence. Link existing reports. Reuse results only when the code, inputs, environment and relevant state still match.
3. Group tightly coupled changes under one owner. Split when the next task has a clear interface and independent verification. Choose the number of sessions and reviews by risk. Keep stable task IDs even when grouping changes.
4. For each block record its prerequisites, owner, write scope, outputs, checks and completion condition. Assign a single editor to shared schemas, evaluation criteria and the integration copy of the plan. Agree on shared interfaces first. Serialise dependent changes, including dependency repos before consumers.
5. Separate behaviour changes from refactoring. Preserve current expectations until a change is approved. Ask once about decisions that affect outcomes and continue independent work. Record the answer and send it to the affected owners.

A possible sequence for a cross-cutting change follows. Omit work that does not apply.

| Block | Work | Exit evidence |
| --- | --- | --- |
| 1 | Reproduce the problem, pin expectations and isolate the shared contract | Baseline, failing example, negative control and agreed base SHA |
| 2 | Run independent workstreams from the same base, then integrate | Commits, focused checks and independent review of the combined behaviour |
| 3 | Close gaps, remove obsolete paths and align documentation | Final diff reviewed against the goal and failure cases |
| 4 | Verify the candidate, then run any authorized external checks | Results by criterion, recorded costs and remaining gaps |

## Dispatch

Use new sessions when requested. Use authorized subagents for bounded investigations or independent reviews. Keep implementation and review independent. If the requested mechanism is unavailable, explain the limitation and agree on a change before substituting another workflow.

Give each concurrent writer its own clean working tree at the agreed revision using the repo's permitted Git workflow. Check the actual product checkout inside a hub worktree. Do not assume submodules, ignored dependencies or private state are present or isolated. Preserve unrelated work. Never duplicate ledgers or copy secrets into task prompts.

For UI work, give implementers the affected flows and [UI guide](ui-design-review.md).
For independent reviewers, defer the full brief below. Send only the neutral
[first pass assignment](../../app-master/playbooks/ui-templates.md#first-pass-assignments)
and runnable materials first. Once impressions are recorded, share the guide,
local decisions and expected checks for the second pass. Collect observations
or explicit gaps per flow before integrating.

Use this brief for each session.

```text
Goal and task IDs
Repo, absolute working directory, starting SHA, plan path and section
Read first, including the relevant local instructions
Owned paths and shared interfaces, other owners and excluded changes
Approved decisions, unresolved choices and stop conditions
Checks, expected observable effects and evidence to return
Permissions for commits, publication, deployment and paid calls
Return commit SHAs, tests and results, risks and plan notes to the coordinator
```

Record the session ID, working directory and base SHA with the task. Have workers keep findings in their worktree's plan or return notes for the designated editor to consolidate. Avoid competing edits to the same file.

## Supervise

- Wait for completion or a request for input using available session tools. Inspect progress at meaningful checkpoints. A timeout, silence or a background process starting does not establish success.
- On a blocker, inspect the actual error and workspace. Route corrections to the current owner. Before reassigning, stop overlapping work and recover existing commits, edits and pending actions. Verify whether external effects already occurred before retrying anything.
- Preserve new user instructions across sessions. Tell affected workers what changed and invalidate only the evidence that depends on it. Report material progress, blockers and decisions to the user.
- After an interruption, recover from the plan, session IDs, Git state and operation journals. Check which workers are still running before dispatching more work.

## Review and integrate

Inspect each diff against the assigned base. Check ownership, hidden changes in behaviour, both successful and rejected operations, state after retry and the tests removed. Ask an independent reviewer to identify concrete failure cases with file references at high-risk boundaries. Resolve findings and verify fixes before accepting the block.

Integrate in dependency order using the repo's allowed workflow. Never merge a pull request. Run focused tests while developing and the required full checks on the integrated candidate. Reuse passing checks for unchanged inputs when repo rules permit. Rerun affected checks after fixes. Keep missing coverage, skipped tests and observed failures distinct.

For recorded responses, check the exact input, context, sequence and resulting effects before replacing a manual success case. Retain tests for invalid proposals, permissions, races, delivery and rollback that a successful recording cannot exercise. Keep essential checks runnable without private archives.

## Metered work

Apply the product's authorization and recovery rules. Assign a single operator and a single shared ledger. Record the approved scope, candidate revision, limits, units, prior spend and stop conditions. Never infer a new grant from a closed run. Do not repeat an approval request already covered by an active grant.

Prepare only requests whose prerequisites are known. Before each batch check unique calls, retries, outstanding reservations and worst-case cost against every remaining limit. Stop at the first limit or applicable stop condition. Reconcile usage, registration and effects before continuing. Resolve uncertain outcomes through the documented read-only recovery path. Never retry a charge just because a response is missing.

## Release temporary workspaces

The coordinator owns cleanup. Record task-created paths at dispatch and have workers identify processes, shared dependencies and files needed after their session. Prefer one scratch root outside the user’s workspace. Reuse an existing checkout when read-only work permits.

After verification and before handoff, stop only task-owned test processes. Check `git worktree list --porcelain`, `git status --porcelain --ignored`, nested trees, retained refs and downstream paths. Save unique results in their intended location. Remove unused clean worktrees with `git worktree remove` from the owning repository, deepest first. Keep branches and any directory with unresolved ownership or active consumers. Verify the remaining list and record paths that must stay. Never delete by name pattern or force past Git protections.

## Handoff

Update the plan as work proceeds. A compact entry is enough.

```text
Task / owner / session / workspace / base → result SHA
Decision and observed effect / tests and evidence / review and fixes
State (pending, active, blocked, verified) / remaining work / next owner
External actions and reconciled totals if applicable
```

Verify the final checkout, deliverables and every acceptance criterion. Follow the [Git workflow](hub-git-workflow.md) and local publication policy. Keep unrelated pointers out of hub commits. Report the result, evidence links, remaining risks, costs and publication status. If blocked, identify the precise missing decision or dependency and the next safe action. Never mark a delegated task complete on the strength of a worker's summary alone.
