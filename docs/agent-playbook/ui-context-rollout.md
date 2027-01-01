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

## Results · 2027-01-01

- A–B completed in App Master 59cba2b. Both commands select real Markdown sections for six topics. All 12 outputs measured 2750–3927 bytes. All 61 tests passed. A standalone offline installation of the packed artifact matched the checkout for every combination. The CLI supplies prompts and cannot inspect a product or grant approval.
- C completed in cac129f, 287417d and 32b75eb. Use `npm run ui:context -- settings` before proposing a change and `npm run ui:review -- settings` for the second pass. Run each separately. The product instructions remain authoritative. Hub helper checks passed.
- D completed in Micro Trainer [#166](https://github.com/MicrowaveDev/micro-trainer/pull/166). The reviewer checked the shared picker, compact Live and recovery guidance against existing tests and code. Trial work used b3ea04e. The owner merged #166 and #164. The hub tracks 1efb2d5 with both.
- E completed in Beauty Bot 29a3aaa and Geesome Locals 2800dfa. Studio had replaced the native network select. Both browser tests now interact with the combobox and verify the selected value. No production code changed. Four root and preview installations match App Master. The full hub verifier passed in an isolated checkout and again in the working hub. Scenario suites passed 3/3 and 17/17. Both preview builds, the Beauty mobile and Studio checks and 47 Locals screens at four widths passed. An optional demo replay lacked its archive in the isolated clone. In the original workspace all 27 offline matches were unchanged before and after the update.

### F · Six fresh sessions

Two short proposal requests covered Micro Trainer answer sources and the Beauty Bot preview catalog. Neither request named App Master, a CLI command or an expected design. Evidence came from tool calls, returned sections and handoffs. The second and third pairs received the explicit working directory. These were routing trials, not usability studies.

| Revision | Context attempted | Review attempted | Observations and correction |
| --- | --- | --- | --- |
| cac129f | 2/2 | 1/2 | Combined output truncated the settings excerpt. The mock review was filtered. Ask for separate, complete calls. |
| 287417d | 1/2 | 0/2 | One agent read only the opening of the hub instructions and missed the route. Move it before instruction order. |
| 32b75eb | 2/2 | 2/2 | Both agents independently obtained both complete excerpts. Both distinguished observations from missing evidence. |

The last Beauty trial reproduced a scrolling search field in Chromium at 320 and 1440 px. The Micro Trainer trial inspected source and reported missing rendered and restart checks. It did not demonstrate every saved picker state. No proposed UI change from these trials was implemented. The small sample establishes that the route works in these cases. It cannot establish consistent future compliance or user comprehension. Recheck a real rendered task when the affected flow next changes.
