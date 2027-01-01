# Designing and reviewing interfaces

## Select the product and topic

As coordinator or implementer, run `npm run task:context -- <repo>` in the hub for the product that owns
the flow. For a new React app from a brief start with `app-master`. Follow
[React mocks](react-mocks.md) for preview paths and consumer verification.

Before proposing or editing even a single control, run
`npm run ui:context -- settings` for a preference or its summary. Substitute
`navigation` for routes and Back, `forms` for input and steps, `help` for
explanatory copy, `layout` for hierarchy and sizing, or `mocks` for previews.
Select one topic per call. Read each UI command separately and in full. Combining it with task:context or filtering through head can hide the relevant check. Both UI commands print offline excerpts from the
checked-out App Master playbooks. They cannot inspect the product or run tests.

Use the product's flow docs, decision records and regression tests to identify
accepted behavior, its rationale and the check that protects it. Flag missing
or conflicting decisions and distinguish pending changes. Use local runtime,
fixture and verification instructions. For broader work follow the
[design guide](../../app-master/playbooks/ui-design-review.md).

## Keep the first impression independent

For independent review, send only the relevant
[first pass assignment](../../app-master/playbooks/ui-templates.md#first-pass-assignments)
and neutral materials for the affected task. Record each reviewer's unaided
observations before sharing guidance, decisions, expected controls or earlier
findings. Label self-checks and record missing independent coverage.

## Check the result and hand off

Run `npm run ui:review -- settings` (substitute the selected topic) for the
second pass, including the final self-check of a proposal. Apply the [checks](../../app-master/playbooks/ui-checks.md) on
the actual surface and run the project's relevant tests. Return **local
decisions** with sources and **observations or gaps** for each affected flow.
Use the [handoff template](../../app-master/playbooks/ui-templates.md#second-pass-and-handoff)
to distinguish browser, native and comprehension evidence. Keep product
evidence in the owning project.

Outside the hub or without the submodule, give implementers and second-pass
reviewers the affected flows and the
[standalone guide](https://github.com/MicrowaveDev/app-master/blob/59cba2b2fb88d06fca2a943f42f701c2c089026f/playbooks/ui-design-review.md).
With the matching package installed, use `app-master ui context <topic>` and
`app-master ui review <topic>` with its bin directory on PATH. Otherwise
include the relevant excerpts with the handoff.
