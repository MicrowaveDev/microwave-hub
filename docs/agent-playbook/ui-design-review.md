# Designing and reviewing interfaces

Use this guide twice. Before the first layout, decide what the user needs to do. Before handoff, perform that task in the implementation. For a concept or screenshot review, identify what the image proves and list the interactions still to check. Keep the scope of the user's request.

## 1. Start with a decision

Write one sentence describing the user, the moment and the intended result. For example, “Before a call, I want to know whether I will get automatic answers and how to start.” Show the smallest supported view first. Can someone tell what will happen next without reading help?

For each changed flow, fill in the relevant rows below. A few lines in the review are enough. Keep explicit requirements, later decisions and design suggestions separate.

| Starting state | Action | Expected change | Must stay stable | Evidence to collect |
| --- | --- | --- | --- | --- |
| Speech model missing | Open setup | Explain what is unavailable and offer setup or manual entry | No recording starts | First-run capture and device call log |
| File selected | Cancel replacement | Previous selection remains | No new permission or false success | Before and after values |
| Reading an answer | A new question arrives | Show a way to jump to it | Current text, scroll and tab positions | Interaction test and paired views |
| Saving fails | Retry | Explain what was saved and what can be recovered | Prior valid destination and user input | Failure and recovery test |

Pick cases that fit the product. Include the normal path and the most consequential failure. Consider first use, partial setup, loading, no results, permission denied, retry, completion and reopening.

## 2. Give each control a reason to be here

| When the user needs it | Where it belongs | Example |
| --- | --- | --- |
| Every run | Beside the primary action | Topic and interview language |
| Occasionally | Settings, with a summary of the current value | Input device or storage folder |
| Only when enabled | Inside the relevant option | API key for an optional provider |
| Only to understand a term | Help available by hover, focus and tap | Model format, full path or shortcut |
| At completion | Beside the result | Open the saved file or copy its path |

- Keep one clear primary action per decision. Label it with its actual outcome. Show demo data, missing prerequisites and degraded behavior when they change expectations. Distinguish “Files selected” from “Verified”.
- Show the scope of recording, external transfers, costs, destructive effects and required consent before commitment. Keep errors and the next recovery action visible. Never hide these in a tooltip.
- Remove repeated headings, decorative containers and instructions already conveyed by controls. Use the product's typography, colors, spacing and icon language across menus, focus states, dialogs and help. Preserve contrast in each supported theme.
- Prefer task names such as “Pause detection” to implementation names. Keep labels visible after fields are filled. Offer choose, change, clear and cancel where relevant. A compact summary should expose missing setup and failures.
- For long settings, group by user goal. An accordion suits independent tasks. Keep comparable choices together when users need to see them side by side. Open the relevant group from a setup prompt and focus its control. Preserve in-progress values across sections.
- Give independent choices separate controls. For example, switching the wording of an answer should keep the selected search result. Label a status as a status so it cannot be mistaken for another tab.

### Can a new user finish without knowing the architecture?

Try a fresh installation with no account, files, keys or prior knowledge. Then try the same task with the intended integration. At each step ask what the user must supply, where they can get it, what stays local and how they know it worked. A clearer label on an unexplained file picker still leaves a novice stuck.

In Micro Trainer, speech recognition supplies a question and the library supplies an answer. Verify both steps independently. A sample question can prove that search works without testing the microphone. A successful transcription can still lead to an empty library. Offer a way to try the product before advanced configuration, show missing dependencies beside the affected action and keep manual configuration available for experienced users.

## 3. Review the transitions

Run the relevant checks in the real component. Compare before and after at the same size. For small changes, focus on the affected control, its neighbors and the closest failure path.

1. **Start from defaults.** Check the primary action with missing, partial and valid input. Exercise cancellation and a rejected action. Confirm that opening settings alone causes no unexpected capture, permission prompt, payment or network request.
2. **Use both keyboard and pointer.** Tab to the first row, hover the last, move away, then press Enter. The keyboard target should remain identifiable. Open help with focus and click, dismiss with Escape and check focus returns. Replace distracting outlines only with an equally visible keyboard cue. Check that shortcuts leave text entry alone.
3. **Inspect boundaries.** Open a real menu, select an item and reopen it. Check the first and last options, scrolling, rounded corners and popovers near window edges. Look for clipped highlights, double borders and focus rings competing with selection. Test a long label, an empty value and a realistic localized string.
4. **Compare geometry.** Toggle disabled, enabled, checked and unread states. Compare tab positions, label baselines, button centers and checkbox alignment with wrapped text. Allow intentional reflow. Check minimum and typical sizes, supported themes and a fractional scale such as 150% for thin lines.
5. **Interrupt the flow.** Deliver a late result while reading, switch views, return and retry. Check selection, scroll, draft values and focus. Reopen the app to distinguish saved preferences from temporary secrets and permissions.
6. **Verify the target runtime.** A passing browser test can miss a collapsed menu in a desktop WebView. For engine-sensitive changes, check actual options and selection in the target runtime where possible. Record what remains untested. Use synthetic data and follow local limits on devices and external services.

## 4. Give the reviewer a concrete assignment

> Review [flow] as [user] trying to [outcome]. Start at [smallest supported size] with [missing prerequisite]. Try [normal action], [interruption] and [recovery]. Verify [what must remain stable]. Use [local test command or evidence]. Report the highest-impact defect first, its reproduction, expected and actual behavior, and the smallest fix. Identify which claims the evidence cannot establish.

Prioritize misleading outcomes, privacy and lost work, then blocked tasks and accessibility, then visual polish. For repeatable failures add a focused regression assertion to the existing suite. Measure positions for layout shifts and inspect rendered pixels for clipping. A viewport overflow check alone misses a highlight clipped inside its parent.

At handoff, link the relevant evidence and identify the revision, viewport, theme, runtime and data source. Separate a mockup, a rendered UI with simulated services and a verified native interaction. State any gaps. A review-only request ends with findings and recommendations.

## Where these checks came from

Micro Trainer is a worked example. Its small window and specific controls are product choices.

- [Setup and recovery](https://github.com/MicrowaveDev/micro-trainer/pull/9) exposed a lost folder preference. Test an accepted start, a rejected replacement and a restart.
- [Answer styles](https://github.com/MicrowaveDev/micro-trainer/pull/11) separated wording from search matches. The later [alignment checks](https://github.com/MicrowaveDev/micro-trainer/pull/13) show how to measure movement when a badge appears.
- [Compact settings](https://github.com/MicrowaveDev/micro-trainer/pull/15) moved infrequent choices out of the main flow. [Follow-up interaction tests](https://github.com/MicrowaveDev/micro-trainer/pull/17) cover the edges of highlighted rows and mixed keyboard and pointer use.
