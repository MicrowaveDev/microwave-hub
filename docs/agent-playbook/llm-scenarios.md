# Testing dialogue and MCP scenarios

Start with `npm run task:context -- app-master` for changes shared by multiple projects. For an application-specific case, load the consumer's context first. Its instructions govern data, allowed models, costs and approvals.

## Run locally

Initialize the app-master submodule and the consumers listed in its manifest entry. Use Node 22 and run `npm ci` in each initialized project. At the hub root, `npm run verify:app-master` checks the pinned revision, lock integrity and installed dependencies, then runs the library tests and each consumer's `npm run test:scenarios`. This gate uses synthetic data without provider credentials. It does not need an archive. For the React gate, also install both previews and Chromium as described in [React mocks](react-mocks.md). Run the private archive checks separately in their owning project.

## Add a scenario

1. Choose a stable ID, synthetic initial state, user turns and expected effects. Check the actual state changes and forbidden effects independently of the final wording.
2. Keep the application adapter in its consumer. It owns request construction, state normalization, storage, permissions, the set of callable tools, validation and response equivalence. Exercise the real application against isolated data. Pass a bounded transport to the runner and preserve call IDs across tool results.
3. Label synthetic responses explicitly. A missing, outdated or ambiguous recording must remain visible. Stop dependent turns on gaps or failed effects. Test a negative case, retry after a lost response and isolation between users. For multi-call turns also test unknown tools and exhausted limits.
4. Keep raw responses, keys, user data and spend records out of the hub and package. A passing local simulation cannot verify a hosted chat client. Paid recording requires a separate explicit grant and the application's durable accounting and recovery procedures.

## Upgrade together

Publish the core Git commit first. Pin its full SHA in both consumers using the HTTPS archive URL and regenerate their npm locks. Verify clean installs, compare existing scenario outcomes and investigate changed results. Commit each consumer on its permitted branch before updating hub pointers. Register additional consumers in both directions in submodules.manifest.json and provide a standalone offline test:scenarios command.

## Coordinator and reviewer workflow

Start by choosing the kind of evidence. A scripted mock tests application behavior given a known response. Exact replay tests a previously captured response against the current request. A free conversation tests what a participant actually decides to do. Track the source even on a MATCH. Results from one mode cannot establish success in another.

| Role | Receives | Returns |
|---|---|---|
| Coordinator | Product contract, allowed actions, revision and spending limits | Fixed initial state, observable acceptance criteria and failure controls |
| Participant for a blind exercise | One synthetic goal card and only the messages and actions actually shown | One message or visible action at a time, then a separate account of unresolved needs |
| Scenario author | Sanitized ordered inputs, starting state and independently established expected effects | A reproducible case, explicit source and one negative test |
| Independent reviewer | Case, expected effects, synthetic output or authorized local replay, observed state | First divergent step, consumer or core owner, disposition and a focused rerun |

Only the coordinator operates the application for blind exercises. Follow the project protocol, isolate participants from repository context and never expose hidden criteria, traces or tool names to them. Stop on completion, dead end, handoff, error or a pre-agreed limit. Keep the participant's debrief out of the conversation. When no adapter for free conversation exists, run scripted cases only and record that limitation. Do not label scripted exchanges as blind. Use additional agents only when authorized.

For a reproducible regression, capture the smallest failing chain before changing code. Preserve user order and session boundaries, distinguish each user turn from its provider steps, then replay on fresh state. Include a second account or an interrupted write when ownership or retries matter. A passing mock does not approve any real publication.

| First observation | Next action |
|---|---|
| MISS, NO_ARCHIVE or INCOMPLETE | Inspect provenance and the missing request. Keep gaps visible. Prepare only an offline plan for any new recording |
| STALE | Compare the input, schema, normalized state, context and previous tool outputs. Fix uncontrolled variability or review the intentional change |
| AMBIGUOUS | Review variants and their sources. Never silently pick the first one |
| BLOCKED | Resolve the earliest failed prerequisite. Continue independent cases |
| HISTORICAL | Use for diagnosis only. Keep the gap in exact coverage |
| MATCH or DIRECT with failed effects | Check ownership, validation, execution, persistence and delivery. Keep the original assertion until independently reviewed |

Return the revision, scenario ID, source, first divergent turn and step, expected and actual effects, outcome of the retry, gaps, errors, warnings and paid usage. A reviewer can accept the change only after checking both the original failure and the negative control. Never refresh an expectation from the response being tested.

### Local entry points

- In `beauty-bot`, follow the local fixture instructions and use `npm run fixtures:help`. Keep private replay on the owning checkout. The adapter retains the exact-prefix rules, authorization and recovery journal.
- In `geesome-locals`, use a fresh temporary directory with `dir=$(mktemp -d)`. Run `npm run scenarios -- synthetic "$dir/fixtures.json"` then `npm run scenarios -- replay "$dir/fixtures.json"`. Both runs execute local tools. Compare their effects. Keep the fixture local. An exact synthetic match still has synthetic provenance.
- For another app, implement its adapter and `test:scenarios` command, then reuse the same review process. Keep product cases, free-dialogue drivers and decisions in the consumer.
