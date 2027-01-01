# UI guidance rollout A–F

Goal: an ordinary UI request leads to relevant guidance, a check of existing product decisions and observable evidence at handoff. A prior small audit found that opening the overview did not guarantee reaching detailed checks. A full multi-file read could truncate the relevant rule. No new UI framework, remote service, approval gate, automatic quality score, deployment, paid calls or production data.

## Sequence and acceptance

| ID | Owner and scope | Depends on | Done when |
| --- | --- | --- | --- |
| A | App Master worker, shared guides and review templates | Plan review | Generic copy, settings, independent review and reusable mock guidance have one source. Preserve existing links and independent first impressions. |
| B | Same worker, existing Node 22 CLI, package and tests | A | Offline app-master ui context and ui review select short relevant sections from the guides. Support settings, navigation, forms, help, layout and mocks. Include an evidence prompt for observed states and gaps. Invalid topics fail clearly. Verify package contents, installed CLI outside checkout, existing commands and npm test. |
| C | Hub worker, scripts and instructions | B | Two npm aliases invoke the checked-out CLI separately from task:context. Keep routing, product selection, handoffs, consumer paths and verification here. Reuse shared instructions. Test both commands, missing input and a clean handoff. |
| D | Micro Trainer worker, docs only | Plan review, parallel with A–B | Record approved decisions and reasons in existing docs, including shared interview picker, compact Live and help, with concrete regression checks. Keep unmerged behavior distinct. No app dependency or product change. |
| E | Two consumer workers, one per repo, root and preview metadata | Pushed B, parallel with C | Beauty Bot and Geesome Locals pin the same HTTPS revision in four installs and lockfiles. Verify installed contents, scenarios and previews through the hub verifier. |
| F | Coordinator and independent agents, audit and this report | C and D, in parallel with E where independent | Give ordinary requests in at least two projects without naming commands. Record actual reads, use of local decisions and demonstrated limits. Verify the integrated hub and report unresolved gaps. |

## Coordination

Start at hub e606d96, App Master 9a5ddea, Micro Trainer 7e69159, Beauty Bot 8fd5496 and Geesome Locals 70c4483. Preserve unrelated work. Coordinator owns this plan, remote publication and integration. Push directly to the respective base branches except Micro Trainer, which uses a separate PR. Do not merge. Use synthetic data. Report browser checks separately from native validation and user comprehension. If version pins change, recheck all four installations before marking E complete.

## Plan review

Accepted with a static topic-to-section map and two commands only. Require nonempty sections, explicit package paths and evidence or gaps. Verify in the initialized hub with the reviewed App Master SHA in the index. Use fresh contexts in F and the D revision for Micro Trainer. Separate unaided impressions from the second pass. Keep session IDs and private workspace paths in a local record.
