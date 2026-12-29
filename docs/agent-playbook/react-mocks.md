# Building applications from React mocks

Read [UI review](ui-design-review.md) and the target project's instructions first.
[App Master](../../app-master/README.md) provides the offline React host and network
hooks. [Dialogue replay](llm-scenarios.md) exercises the service boundary separately.

## Working loop

1. Choose a user goal, role, start screen, success state and recoverable failure.
   Record the screen IDs in the project's preview registry. Include empty, pending,
   permission, conflict and retry states where relevant. Use synthetic data only.
2. Build the first interactive version in the product's shared JSX directory.
   Take display data, localized labels, slots and callbacks as props. Keep transport,
   authorization, storage and preview controls in separate adapters. Both entry points
   must import the same component. Share its styles or preserve the project's class
   contract. Do not copy approved screens into a second implementation.
3. In a single preview module call createMockReact(React) once. Pass a pure seed to
   usePreview, key the draft subtree by revision, and use NetworkProvider for
   cancellable reads and saves. Bind navigation and simulated roles locally.
   Keep the preview isolated from real accounts, tokens, MCP writes and analytics.
4. Hand off a runnable preview, stable screen links, target widths and synthetic
   steps. Have an independent agent review the actual screens and keyboard, loading,
   retry, reset and back behavior. Capture owner edits against the screen ID.
   Apply text changes deliberately in the localized product source. Record explicit
   approval before treating a screen as approved. A test pass is technical evidence.
5. Connect the approved view to the real controller. Recheck access, disabled states,
   stale responses, actual persistence and back navigation using isolated fixtures.
   Review the same mobile and desktop states. Keep unapproved changes visible in
   handoff. Never infer permission to deploy from review feedback.

## Current adapters

| Project | Preview | Shared views | Local verification |
| --- | --- | --- | --- |
| Beauty Bot | beauty-bot/mocks | web/src/components | npm --prefix mocks run build && node --test mocks/*.test.mjs test/mock-mobile.mjs |
| Geesome Locals | geesome-locals/docs/redesign | src/ui (places, recipes, saved, review) | npm --prefix docs/redesign run build && (cd docs/redesign && node check.mjs) |

Run the last column from the project root. Beauty provides a Vite preview with
role links. Locals builds docs/redesign/dist/index.html for offline review.
Keep exported reviews free of real personal data.

## Installation and updates

Use Node 22.21+ and Chromium from the projects' Playwright installations.
From the initialized hub run

```sh
for dir in app-master beauty-bot beauty-bot/mocks geesome-locals geesome-locals/docs/redesign
do
  (cd "$dir" && npm ci) || exit 1
done
(cd beauty-bot && npx playwright install chromium)
(cd geesome-locals && npx playwright install chromium)
npm run verify:app-master
```

For a shared change, test and push app-master first. Pin its full commit
in the root and preview of each consumer and commit both lockfiles.

```sh
sha=$(git -C app-master rev-parse HEAD)
for dir in beauty-bot beauty-bot/mocks geesome-locals geesome-locals/docs/redesign
do
  (cd "$dir" && npm install -D "@microwavedev/app-master@https://codeload.github.com/MicrowaveDev/app-master/tar.gz/$sha") || exit 1
done
git add app-master
npm run verify:app-master
```

The gate compares the staged gitlink with installed files and integrity, runs
offline scenarios, builds previews, mounts the hooks in Chromium with each
preview's React, checks shared JSX imports and runs product browser checks.
Run both production builds and affected project tests separately.
For another consumer register both directions of the manifest dependency,
add reactMock with its directory, appEntry, entries and shared prefixes, and
extend the browser checks. The graph check uses the Locals esbuild installation
and follows local JS imports with external packages. Maintain resolver aliases
when changing the build. Only the pure /action entry is allowed in product UI.
