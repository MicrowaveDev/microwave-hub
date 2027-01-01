# Designing and reviewing interfaces

Start with the [App Master design and review guide](../../app-master/playbooks/ui-design-review.md).
It covers new designs, targeted fixes, and review-only work. Read it before
proposing layouts and again on the rendered result. Use the product's local
instructions for supported runtimes, design tokens, fixtures, and test commands.

- [Interface checks](../../app-master/playbooks/ui-checks.md) cover hierarchy, copy, accessibility, transitions, and retained state.
- [Brief and review templates](../../app-master/playbooks/ui-templates.md) include separate visual and usability assignments.
- [React mocks in this hub](react-mocks.md) covers preview wiring and verification for registered consumers.

For changes to settings or explanatory text, include the
[help-closed check](../../app-master/playbooks/ui-checks.md#give-each-control-a-reason-to-be-here)
after the unaided first pass. Check both first use and return with saved settings.
Record what the reviewer thought was active and what they tried first.

For a new visual direction, compare the same tasks on a small set of screens
before expanding. Preserve the existing version for comparison. Give independent
reviewers the goal, starting state, supported sizes, and a runnable revision.
Keep proposed solutions and earlier verdicts out of their first pass. Return
evidence and unresolved choices to the owner.

When handing off outside the hub or without initialized submodules, include the
[standalone guide](https://github.com/MicrowaveDev/app-master/blob/9a5ddea6c38e0c040b681b535ef0059275e1052b/playbooks/ui-design-review.md)
and the affected user flows. Keep reusable rules in App Master and product-specific
evidence in the owning project.
