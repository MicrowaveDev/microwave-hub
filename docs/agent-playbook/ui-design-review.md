# Designing and reviewing interfaces

Use this guide for any user-facing interface, from a single control to a complete product. Apply the checks relevant to its platform, audience and task. Follow the project's design system and platform conventions. Examples illustrate decisions, not a prescribed layout.

Use it twice. Before the first layout, decide what the user needs to do. Before handoff, perform that task in the implementation. For a concept or screenshot review, identify what the image proves and list the interactions still to check. Keep the scope of the user's request.

## 1. Start with a decision

Write one sentence describing the user, the moment and the intended result. For example, “On a phone, a returning customer needs to find a delayed order and see the next step.” Identify what should be noticed first, what can wait and what success looks like. On a reading or monitoring screen, the content itself may be the priority.

For each changed flow, fill in the relevant rows below. A few lines in the review are enough. Keep explicit requirements, later decisions and design suggestions separate.

| Starting state | Action | Expected change | Must stay stable | Evidence to collect |
| --- | --- | --- | --- | --- |
| Empty workspace | Create first item | Show the new item and how to edit it | No unrelated setup required | First-use walkthrough |
| File selected | Cancel replacement | Previous selection remains | No new permission or false success | Before and after values |
| Reading a message | A new message arrives | Show a way to jump to it | Current text, scroll and tab positions | Interaction test and paired views |
| Saving fails | Retry | Explain what was saved and what can be recovered | Prior valid destination and user input | Failure and recovery test |

Pick cases that fit the product. Include the normal path and the most consequential failure. Consider first use, partial setup, loading, no results, permission denied, retry, completion and reopening.

## 2. Give each control a reason to be here

| When the user needs it | Where it belongs | Example |
| --- | --- | --- |
| Every task | Near the content it affects | Date range above a report |
| Occasionally | Preferences or a secondary menu | Default currency |
| Only when enabled | Inside the relevant option | Repeat interval for a recurring event |
| Only to understand a term | Help available by hover, focus and tap | File format or shortcut |
| At completion | Beside the result | View order or download receipt |

- Where a decision is required, emphasize its primary action. Label it with the actual outcome. Show sample data, missing prerequisites and degraded behavior when they change expectations. Distinguish “Saved locally” from “Synced”.
- Show the scope of data collection, external transfers, costs, destructive effects and required consent before commitment. Keep errors and the next recovery action visible. Never hide these in a tooltip.
- Remove repeated headings, decorative containers and instructions already conveyed by controls. Use the product's typography, colors, spacing and icon language across menus, focus states, dialogs and help. Preserve contrast in each supported theme.
- Use the user's vocabulary. Prefer “Download invoice” to “Generate PDF artifact”. Keep labels visible after fields are filled. Offer choose, change, clear and cancel where relevant. A compact summary should expose missing setup and failures.
- For long settings, group by user goal. An accordion suits independent tasks. Keep comparable choices together when users need to see them side by side. Open the relevant group from a setup prompt and focus its control. Preserve in-progress values across sections.
- Give independent choices separate controls. Switching a gallery from grid to list should keep the current filter and selection. Make status indicators visually distinct from tabs and buttons.

### Can a new user finish without knowing the architecture?

Try the first visit with realistic defaults and no prior knowledge. Repeat with saved data or a connected account. At each step ask what the user must supply, where they can get it, what changes and how they know it worked. A clearer label on an unexplained file picker still leaves a novice stuck. Offer an example, a preview or a safe way to try the task when practical.

### Choose the checks that fit the surface

| Surface | Try this before approving |
| --- | --- |
| Content page or navigation | Enter through a deep link. Can the reader identify where they are, scan headings and return without losing their place? |
| Form or checkout | Submit incomplete data, fix one field and submit twice. Preserve valid input, associate errors with fields and prevent duplicate effects. |
| Table, chart or dashboard | Compare zero, missing, stale and filtered data. Check units, sorting, empty results and a way to clear filters. |
| Editor or canvas | Change selection, undo, interrupt a save and reopen. Check what persisted and how unsaved work is recovered. |
| Mobile or touch interface | Open the software keyboard, rotate and go back. Keep the focused field and next action reachable. Provide alternatives to hover and precision gestures. |
| Command-line interface | Check help, narrow terminals, invalid input and cancellation. Keep errors actionable and avoid relying on color or animation alone. |

### Make the visual hierarchy deliberate

Start with reading order and group related items by proximity. Use consistent alignment, type sizes and spacing before adding borders. Reserve strong contrast for important content, actions and warnings. Review realistic dense content as well as sparse states. At narrow widths decide what wraps, moves or scrolls. Preserve access to essential values and actions.

Use semantic controls with accessible names, roles and states. Check logical focus order and announcements for errors and asynchronous updates. Support text enlargement, sufficient contrast, usable touch targets and reduced motion where applicable. Test important distinctions without color. Check right-to-left layouts when supported.

### Inspect the whole screen before approving individual controls

Review the first working layout while it is still cheap to change. Repeat after adding features. For visual work, open the rendered screen at its intended size with the pointer away from controls. Inspect hover separately.

1. **Compare like with like.** Put the current screen beside the agreed reference at the same size, theme and state. If there is no reference, use the previous implementation or the stated task. Identify newly competing actions, missing context and deliberate deviations. Keep earlier feedback in scope.
2. **Read it cold.** Without the developer's explanation, name what draws the eye first, what the user can do now and what happens next. If several elements compete, defer decisions that only matter later. Keep consequential warnings visible at the point of decision. Check whether a returning user can skip setup.
3. **Trace alignment.** Follow the leading and trailing edges through headings, fields and actions. Inspect internal padding, baseline, icon spacing and the gap between groups. Check for an isolated button pushed to one side by inherited styles, a detached disclosure icon or a control that touches its border. Compare equivalent controls on adjacent screens.
4. **Review the result again.** For each material mismatch, fix and recapture it or explain the unresolved difference. During a review-only task, report the mismatch and proposed correction. Passing interaction tests and a lack of overflow do not establish visual quality.

## 3. Review the transitions

Run the relevant checks in the real component. Compare before and after at the same size. For small changes, focus on the affected control, its neighbors and the closest failure path.

1. **Start from defaults.** Check the primary action with missing, partial and valid input. Exercise cancellation and a rejected action. Confirm that opening settings alone causes no unexpected capture, permission prompt, payment or network request.
2. **Use both keyboard and pointer.** Tab to the first row, hover the last, move away, then press Enter. The keyboard target should remain identifiable. Open help with focus and click, dismiss with Escape and check focus returns. Replace distracting outlines only with an equally visible keyboard cue. Check that shortcuts leave text entry alone.
3. **Inspect boundaries.** Open a real menu, select an item and reopen it. Check the first and last options, scrolling, rounded corners and popovers near window edges. Look for clipped highlights, double borders and focus rings competing with selection. Test a long label, an empty value and a realistic localized string.
4. **Compare geometry.** Toggle disabled, enabled, checked and unread states. Compare tab positions, label baselines, button centers and checkbox alignment with wrapped text. Allow intentional reflow. Check minimum and typical sizes, supported themes and a fractional scale such as 150% for thin lines.
5. **Interrupt the flow.** Deliver a late result while reading, switch views, return and retry. Check selection, scroll, draft values and focus. Reopen the app to distinguish saved preferences from temporary secrets and permissions.
6. **Verify the target runtime.** A passing browser test can miss a collapsed menu in a desktop WebView. For engine-sensitive changes, check actual options and selection in the target runtime where possible. Record what remains untested. Use synthetic data and follow local limits on devices and external services.

## 4. Give the reviewer a concrete assignment

> Review [flow] as [user] trying to [outcome]. Compare the rendered screen with [reference or stated goal]. Identify the first thing you notice and which decisions could wait. Start at [smallest supported size] with [missing prerequisite]. Try [normal action], [interruption] and [recovery]. Verify [what must remain stable]. Use [local test command or evidence]. Report the highest-impact defect first, its reproduction, expected and actual behavior, and the smallest fix. Identify which claims the evidence cannot establish.

Prioritize misleading outcomes, privacy and lost work, then blocked tasks and accessibility, then visual polish. For repeatable failures add a focused regression assertion to the existing suite. Measure positions for layout shifts and inspect rendered pixels for clipping. A viewport overflow check alone misses a highlight clipped inside its parent.

At handoff, link the relevant evidence and identify the revision, viewport, theme, runtime and data source. Separate a mockup, a rendered UI with simulated services and a verified native interaction. State any gaps. A review-only request ends with findings and recommendations.

Keep product-specific examples, dimensions, test commands and regression history in the project's own documentation. Link to this guide from local instructions when a project also runs standalone.
