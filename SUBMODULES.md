# Hub Submodule Map

Use this file to quickly identify which repository the user is talking about before editing code.

Operational metadata lives in [submodules.manifest.json](/Users/microwavedev/workspace/microwave-hub/submodules.manifest.json). Use this file for routing and the manifest for branch, install, and verification details.

## Quick Routing

| If the user mentions... | Start in... | Why |
| --- | --- | --- |
| therapy app, bot journal, check-ins, therapist cabinet, Telegram mini app, visual novel engine | `psycho-game` | This repo combines the game engine and the Bot Journal web platform. |
| GeeSome node, IPFS node, storage node, GeeSome API, static site generator, groups, posts | `geesome-node` | Backend node for file storage, social features, APIs, and generated sites. |
| App Master, Review Studio, new React application, React mocks, React-моки, shared MCP scenario runner, fixture selection, dialogue replay | `app-master` | Offline scenarios and browser-safe React preview core. Product-specific cases belong in their consumers. |
| Porto food places, opening hours, Google Places refresh, local food finder | `geesome-locals` | React + Express app for checking which places are open, with Google Places refresh support. |
| GeeSome shared IPFS helpers, trie, PGP, IPLD helpers | `geesome-libs` | Shared low-level library code used by the GeeSome stack. |
| artist posting tool, social publishing, Tumblr, Twitter, Bluesky, creator panel | `geesome-artist` | Social-posting oriented app/server with integrations for multiple networks. |
| GeeSome frontend, old Vue UI package, parcel build, published UI package | `geesome-ui` | Packaged frontend/UI layer for GeeSome clients. |
| GeesomeChan, Telegram NSFW moderation bot, spoiler reposts, Stars balance, client PM review lane | `blog-master` | Contains the GeesomeChan moderation system and related operational scripts. |
| mushroom lore, Telegram archive, OCR reposts, character dossiers, PDF lore generation, Mycelium Autobattler, telegram mini app game, backpack, inventory, prep screen, artifact card, bag preview, loadout, item caption, replay, shop, season rank | `mushroom-master` | Two product surfaces: the lore PDF pipeline (`src/`, `data/`) and the Mycelium Autobattler Telegram Mini App (Vue frontend in `web/`, Express backend in `app/server/`). |
| meat master, grill autobattler, bikini fighters, second backpack game, backpack-game-core consumer | `meat-master` | Second backpack game prototype that consumes the shared core through a nested submodule. |
| microwave girls, social cross-posting, Twitter scraping, Bluesky, Discord posting, Tumblr, self repost | `microwave-girls` | Social cross-posting/scraping app spanning Twitter, Bluesky, Discord, Tumblr, and Telegram. |
| artist-helper, Threads proposals, Telegram PM post ideas, image-description queue, image description queue, artist context documents, artist background and works | `artist-helper` | Telegram bot and helper workflows for daily artist Threads post proposals from Markdown context. |
| travel planner, route optimizer, itinerary requirements, multi-city trip, flights | `microwave-travel` | Vue + Node app for optimizing multi-city travel routes with simple constraints and deadlines. |
| agent viewer, agent logs, rollout JSONL, Codex sessions, Claude task outputs | `agent-viewer` | Local viewer for agent task/session outputs and log analysis exports. |
| apiDoc template, API docs template, generated docs UI, docs theme | `apidoc-template` | HTML/CSS/JS template used by generated API documentation. |
| apiDoc TypeScript plugin, `@apiInterface`, API docs parsing, generated API schema parsing | `apidoc-plugin-ts` | TypeScript parser/plugin support for API documentation generation. |
| beauty bot, salon booking | `beauty-bot` | Private Telegram booking project. |
| micro-memora, Micro Memora, offline semantic retrieval, локальный семантический поиск | `micro-memora` | Planned Rust library for ranking local documents. |
| AI Hysteria, ai-histeria, ai-hysteria, ИИ-Истерия | `ai-histeria` | Public statement archive, editorial reviews and rhetoric clock. |
| micro-trainer, Micro Trainer, Memora Live, тренажёр интервью | `micro-trainer` | Cross-platform desktop client for interview practice and recording. |
| турнир на ставках, bet.settled, bet.rollback | `igame-app` | Tournament leaderboard. |

## Detailed Notes

### `psycho-game`

- Commit and push directly to `dev` without pull requests. The owner merges into `main` when ready.

- Primary role: combined repo for a visual novel engine and the Bot Journal therapy platform.
- Strong signals:
  - Express API
  - Vue SSR web app
  - Telegram Mini App auth
  - check-ins, therapist/admin flows, E2EE journal features
- Read first:
  - [psycho-game/AGENTS.md](/Users/microwavedev/workspace/microwave-hub/psycho-game/AGENTS.md)

### `geesome-node`

- Primary role: GeeSome backend node for decentralized file storage and social/media features.
- Strong signals:
  - IPFS storage
  - groups, posts, content APIs
  - static site generation
  - backend migrations and test suites
- Read first:
  - [geesome-node/AGENTS.md](/Users/microwavedev/workspace/microwave-hub/geesome-node/AGENTS.md)
  - [geesome-node/README.MD](/Users/microwavedev/workspace/microwave-hub/geesome-node/README.MD)
- Useful entry points:
  - `app/`
  - `docs/`
  - `index.ts`

### `app-master`

For a new project from a text brief start with the [playbook](app-master/playbooks/from-brief.md) and [reference app](app-master/examples/reference-app/README.md). For mock-first UI development, see [React mocks](docs/agent-playbook/react-mocks.md).

Use [App Master](app-master/README.md) for shared scenario tools, fixture matching, bounded tool execution and offline reports. Read its [instructions](app-master/AGENTS.md) and the [scenario playbook](docs/agent-playbook/llm-scenarios.md). Run `npm run verify:app-master` after updating both consumers.

### `geesome-locals`

- Primary role: small local-food finder app with Vue frontend, Express backend, SQLite storage, and optional Google Places refresh.
- Strong signals:
  - Porto-area food places
  - open-now queries by day/hour
  - Google Places API cost concerns
- Read first:
  - [geesome-locals/AGENTS.md](/Users/microwavedev/workspace/microwave-hub/geesome-locals/AGENTS.md)
  - [geesome-locals/README.md](/Users/microwavedev/workspace/microwave-hub/geesome-locals/README.md)

### `geesome-libs`

- Primary role: shared helper library for IPFS/IPLD, trie structures, wrappers, and crypto-related helpers.
- Strong signals:
  - helper functions used by other GeeSome repos
  - library-only changes with no direct app UI
- Read first:
  - [geesome-libs/AGENTS.md](/Users/microwavedev/workspace/microwave-hub/geesome-libs/AGENTS.md)
  - [geesome-libs/README.md](/Users/microwavedev/workspace/microwave-hub/geesome-libs/README.md)
- Useful entry points:
  - `src/base36Trie.ts`
  - `src/JsIpfsService.ts`
  - `src/ipfsHelper.ts`
  - `src/pgpHelper.ts`

### `geesome-artist`

- Primary role: social publishing/server app with integrations for multiple external platforms.
- Strong signals:
  - posting or syncing to Tumblr, Twitter/X, Bluesky, or similar services
  - creator/admin tooling
  - Express + Sequelize + Vue app structure
- Read first:
  - [geesome-artist/AGENTS.md](/Users/microwavedev/workspace/microwave-hub/geesome-artist/AGENTS.md)
  - [geesome-artist/package.json](/Users/microwavedev/workspace/microwave-hub/geesome-artist/package.json)
- Useful entry points:
  - `index.ts`
  - `app/`
  - `frontend/`

### `geesome-ui`

- Primary role: older packaged GeeSome frontend/UI layer published as `@geesome/ui`.
- Strong signals:
  - Vue 2 UI work
  - Parcel build issues
  - package publishing or dist generation
- Read first:
  - [geesome-ui/AGENTS.md](/Users/microwavedev/workspace/microwave-hub/geesome-ui/AGENTS.md)
  - [geesome-ui/package.json](/Users/microwavedev/workspace/microwave-hub/geesome-ui/package.json)
- Useful entry points:
  - `src/`
  - `assets/`
  - `locale/`

### `blog-master`

- Primary role: GeesomeChan Telegram moderation and NSFW filtering system.
- Strong signals:
  - media moderation
  - spoiler reposts
  - oversized video review lane
  - Telegram Stars balance or payment flow
- Read first:
  - [blog-master/AGENTS.md](/Users/microwavedev/workspace/microwave-hub/blog-master/AGENTS.md)
  - [blog-master/Readme.md](/Users/microwavedev/workspace/microwave-hub/blog-master/Readme.md)

### `mushroom-master`

- Two product surfaces in one repo. Identify the active surface before picking a verify command.
  - **Lore pipeline:** Telegram channel archiver plus OCR, lore generation, character routing, and PDF output. Lives in `src/`, `data/<channel>/`, and the `npm run regenerate` / `npm run analyze:pdf-structure` / `npm run set-message-hashtags` commands.
  - **Mycelium Autobattler:** Telegram Mini App game. Vue frontend in `web/`, Express backend in `app/server/`, shared code in `app/shared/`, Playwright specs in `tests/game/`. Verified with `npm run game:test`, `npm run game:test:e2e`, `npm run game:test:screens` (and `:debug`).
- Lore strong signals: Telegram fetch/regenerate workflows, OCR repost management, hashtag routing, page-image review, character manifests.
- Game strong signals: backpack, inventory, prep screen, artifact card, bag preview, loadout, item caption, replay, shop, season rank, achievement badge.
- Read first:
  - [mushroom-master/AGENTS.md](/Users/microwavedev/workspace/microwave-hub/mushroom-master/AGENTS.md) — the "Surfaces" block at the top tells you which verify command and design-rule section apply.
  - [mushroom-master/README.md](/Users/microwavedev/workspace/microwave-hub/mushroom-master/README.md)

### `meat-master`

- Primary role: second backpack-game prototype using the shared
  `backpack-game-core` mechanics through a nested submodule.
- Strong signals:
  - Meat Master / grill autobattler
  - bikini fighter characters
  - shared backpack-game-core consumer work
  - starter bag/artifact gameplay borrowed from Mushroom Battles
- Read first:
  - [meat-master/AGENTS.md](/Users/microwavedev/workspace/microwave-hub/meat-master/AGENTS.md)
  - [meat-master/README.md](/Users/microwavedev/workspace/microwave-hub/meat-master/README.md)
- Useful entry points:
  - `src/game.js`
  - `src/main.js`
  - `tests/core-consumption.test.js`

### `microwave-girls`

- Primary role: social cross-posting / scraping service with integrations across multiple networks.
- Strong signals:
  - Twitter scraping or posting
  - Bluesky / atproto posting
  - Discord posting
  - Tumblr posting
  - Telegram bot flows
  - self repost / cross-network repost handling
- Read first:
  - [microwave-girls/package.json](/Users/microwavedev/workspace/microwave-hub/microwave-girls/package.json)
- Useful entry points:
  - `index.ts`
  - `app/`
  - `frontend/`
  - `migrations/`

### `artist-helper`

- Primary role: Telegram bot and helper scripts for artist posting workflows.
- Strong signals:
  - Threads post proposals
  - artist background and works context
  - Telegram PM updates saved as Markdown
  - daily creator post ideas
- Read first:
  - [artist-helper/README.md](/Users/microwavedev/workspace/microwave-hub/artist-helper/README.md)
- Useful entry points:
  - `threadsBot.js`
  - `data/artist-context/`

### `microwave-travel`

- Primary role: simple Vue + Node.js travel planner for optimizing rough multi-city itinerary requirements.
- Strong signals:
  - travel planner
  - route optimizer
  - itinerary requirements
  - deadlines such as visiting a city before a date
  - multi-city flight or trip planning
- Read first:
  - [microwave-travel/README.md](/Users/microwavedev/workspace/microwave-hub/microwave-travel/README.md)
- Useful entry points:
  - `src/`
  - `server/`

### `agent-viewer`

- Primary role: local viewer for agent task/session outputs, Codex rollout JSONL, and Claude task outputs.
- Strong signals:
  - agent logs or session viewer
  - Codex sessions
  - rollout JSONL
  - Claude task outputs
- Read first:
  - [agent-viewer/package.json](/Users/microwavedev/workspace/microwave-hub/agent-viewer/package.json)
- Useful entry points:
  - `server.js`
  - `public/`
  - `docs/`

### `apidoc-template`

- Primary role: generated API documentation template/theme used by GeeSome API docs.
- Strong signals:
  - apiDoc template or docs UI changes
  - generated API docs layout, navigation, or client-side behavior
  - replacing or simplifying inherited apidoc template dependencies
- Useful entry points:
  - `template/`
  - `docs/`
  - `examples/`

### `apidoc-plugin-ts`

- Primary role: TypeScript parser/plugin support for apiDoc annotations and generated API schema metadata.
- Strong signals:
  - TypeScript parsing for API docs
  - `@apiInterface`
  - generated API schema parsing bugs
  - apidoc plugin dependency cleanup
- Useful entry points:
  - `src/`
  - `test/`
  - `package.json`

### `beauty-bot`

- Private submodule. Access is required to initialize it.
- Commit and push directly to `dev` without pull requests. Follow `beauty-bot/AGENTS.md` and the project plan in `beauty-bot/README.md`.

### `micro-memora`

- Offline Rust search library. Run Cargo checks per the manifest. The model comparison requires explicit local files. See [local instructions](micro-memora/AGENTS.md) and [retrieval plan](micro-memora/docs/plan.md). Open PRs against `main`.
- Keep Live UI, GPT and library sync in Micro Trainer. The Memora server is a separate optional checkout. Add the build dependency to the manifest when Micro Trainer consumes a pinned library revision.

### `ai-histeria`

- Start with [local instructions](ai-histeria/AGENTS.md), [concept](ai-histeria/docs/concept.md) and [MVP plan](ai-histeria/docs/mvp.md).
- Documentation only. Open PRs against `main`.

### `micro-trainer`

- Open-source desktop interview client. Memora is a separate knowledge service.
- Follow [local instructions](micro-trainer/AGENTS.md) and [the implementation plan](micro-trainer/docs/plan.md). Open PRs against `main`.

### `igame-app`

- NestJS tournament service using PostgreSQL and RabbitMQ.
- Follow `igame-app/AGENTS.md` and open pull requests against `main`.

## Ambiguity Rules

- If a request mentions `GeeSome` without more detail:
  - backend/API/IPFS usually means `geesome-node`
  - shared helper code usually means `geesome-libs`
  - frontend package/build usually means `geesome-ui`
  - content/social publishing integrations usually means `geesome-artist`
  - generated API documentation template/plugin work usually means `apidoc-template` or `apidoc-plugin-ts`
- If a request mentions Telegram bots:
  - therapy/journal/check-in flows usually mean `psycho-game`
  - moderation/spoiler reposts usually mean `blog-master`
  - lore archiving/OCR/PDF generation usually mean `mushroom-master`
- If a request mentions travel planning, route optimization, or itinerary deadlines, start in `microwave-travel`.
- If a request spans multiple repos, say that explicitly and list the intended order before editing.

## Optional repositories

These independent, ignored checkouts have no hub gitlinks. Standard setup and pointer updates skip them. With access, clone the private career-workspace repository recursively into `career-workspace/` and open that directory as a standalone project. The public CLI lives at `career-workspace/career-agent/`. For Materials use a sibling `memora/` checkout of MicrowaveDev/memora with the Materials CLI available on `main`.

Use `npm run task:context -- --skip-pull <path>` for these checkouts. Follow the private README to restore local data and provision the isolated service. Use `npm run career:contacts -- setup` to check CLI readiness. Use `career:validate`, `career:memory:build`, `career:memory:start`, `career:memory:diff`, `career:memory:sync` and `career:memory:test` via npm. Only sync reviewed material. Search with `npm run career:search -- "query"`. Search and sync use an external embeddings provider. Never put personal data in hub commits, issues or logs.
