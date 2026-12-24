# AGENTS.md

Rules for any coding agent working in this repo. Read `PLAN.md` first.

## Commands

- `npm install`: install
- `npm run dev`: dev server (http://localhost:5173)
- `npm run lint`: lint
- `npm run build`: production build
- `npm test`: unit tests (from Phase 3)

## Workflow

1. Work on **one phase at a time**, in order.
2. List the phase’s tasks as small steps before coding.
3. Commit after every step (see below).
4. When the phase’s “Done when” passes, push and stop. Report what changed and wait for Jericho.

## Commits: small and frequent

Jericho wants a full commit history for his GitHub activity. Get there by splitting work finely.

- One logical change per commit: one component, one style block, one hook, one fix, one test, one doc update.
- Commit as soon as that change works. Never batch a whole phase into one commit.
- Aim for at least 8 commits per phase when the work supports it.
- **Never** make empty commits, whitespace churn, add-then-revert pairs or backdated commits.
- The app must build at every commit.
- Format: Conventional Commits, for example `feat(snow): add height map for composer drift`.
- Commit with the repo’s configured git user. Do not change `user.name` or `user.email`.
- Push to `main` at the end of each phase. No force pushes.

## Code rules

- Functional React components and hooks, JavaScript.
- Plain CSS with the variables in `styles/tokens.css`. No UI kit.
- Keep per-frame snow data in refs, not React state.
- Clean up every timer, listener and animation frame.
- Add no dependency without saying why.

## Guardrails

- Never edit, shorten or “fix” the text in `content/message.js`. It is Jericho’s own wording.
- No backend, analytics, tracking or AI API calls.
- No Claude or Anthropic names, logos or icons in the UI.
- The finale shows the scene and family only.
