# CLAUDE.md

@AGENTS.md

`AGENTS.md` above holds the shared rules (commands, commits, code, guardrails). `PLAN.md` holds the spec and phases.

## Claude Code specifics

- At the start of a session, read `PLAN.md`, then run `git log --oneline -15` to find where we left off.
- Start each phase in plan mode and get approval before editing.
- Before each commit, check `git status` and stage only the files for that change.
- After UI changes, ask Jericho to check at phone width (375 px) if you cannot view it yourself.
- At the end of a phase, tick it off under “Progress” below and commit that edit.

## Progress

- [x] Phase 0: Setup
- [x] Phase 1: Chat screen
- [x] Phase 2: Snow
- [x] Phase 3: Unlock and reply
- [x] Phase 4: Finale
- [ ] Phase 5: Polish and deploy
