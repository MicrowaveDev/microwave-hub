---
name: prepare-twitter-posts
description: Prepare GeeSome Twitter/X posts for the owner's manual publication on “подготовь посты”, “подготовь твиттер” or “подготовь очередь для X”. Skip other platforms, setup questions, previews and explicit publication requests.
---

# Prepare Twitter posts

Read [manual preparation](../../../docs/agent-playbook/twitter-manual.md) first.
Use its hub-root CLI commands. Start with status even if an earlier run
reported an empty queue. Keep each profile separate. For interrupted work
follow the processing row's nextAction and reservation.stale. Never
recalculate age from recordedAt or the local clock. Report incomplete
coverage. A recover hint still requires independent confirmation.
Use CLI feed with cookies only, without browser MCP. Never open receipts, cookies,
configuration or raw API responses. Never treat a claimed stage or a missing
match as proof that no post was sent.

Only process due: true rows. Never include future jobs or change existing
manual_ready rows. Trust the operator's SFW/NSFW assignments. Do not
classify, reroute or skip based on appearance. For each profile with due work
read feed --pages 3 once. Use inspect-batch in global schedule order and
prepare-batch --check before saving reviewed captions via stdin. Vary hooks,
avoid scene inventories and repeated phrasing. Never use /tmp, ad hoc
scripts or saved feed files. Verify per-job results as in the playbook.
Stop at Awaiting manual publication. Do not claim, publish, engage or
acknowledge a result. Report counts and blockers by profile.
