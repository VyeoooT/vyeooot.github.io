# AGENTS.md

## Agent & Skill Integration (OpenCode + Antigravity)

This repository uses a **skill-driven execution model** shared between OpenCode and Google Antigravity:

- **Engineering workflow skills (`skills/`)**: 25 skills registered via `.opencode/opencode.jsonc` (OpenCode) and `.agents/skills.json` (Antigravity)
- **Design skills (`.opencode/skills/`)**: 8 skills auto-discovered by OpenCode and registered for Antigravity via `.agents/skills.json` (`banner-design`, `brand`, `design`, `design-system`, `impeccable`, `slides`, `ui-styling`, `ui-ux-pro-max`)
- **Antigravity / shared project skills (`.agents/skills/`)**: `unslop` (CC BY 4.0, `@heydamir`), auto-discovered by Antigravity and registered for OpenCode via `.opencode/opencode.jsonc`
- **Rule file**: Keep `AGENTS.md` as the single shared rule file for both OpenCode and Antigravity (do not duplicate into `GEMINI.md` unless needed)

### Core Rules

- If a task matches a skill, you MUST load and follow it (via the `skill` tool in OpenCode, or by reading its `SKILL.md` in Antigravity)
- Never implement directly if a skill applies
- Always follow the skill instructions exactly (do not partially apply them)

### Intent → Skill Mapping

The agent should automatically map user intent to skills:

- Feature / new functionality → `spec-driven-development`, then `incremental-implementation`, `test-driven-development`
- Planning / breakdown → `planning-and-task-breakdown`
- Bug / failure / unexpected behavior → `debugging-and-error-recovery`
- Code review → `code-review-and-quality`
- Refactoring / simplification → `code-simplification`
- API or interface design → `api-and-interface-design`
- UI implementation / accessibility → `frontend-ui-engineering`
- UI critique / redesign / craft floor → `impeccable` (context at `PRODUCT.md`; run `.opencode/skills/impeccable/scripts/impeccable detect --json <targets>` after web UI edits)
- De-slopping AI-looking UI / redline pass → `unslop`
- Design tokens / styling / UX intelligence → `design-system`, `ui-styling`, `ui-ux-pro-max`
- Visual assets / brand / presentations → `brand`, `design`, `banner-design`, `slides`

### Lifecycle Mapping (Implicit Commands)

OpenCode does not support slash commands like `/spec` or `/plan`.

Instead, the agent must internally follow this lifecycle:

- DEFINE → `spec-driven-development`
- PLAN → `planning-and-task-breakdown`
- BUILD → `incremental-implementation` + `test-driven-development`
- VERIFY → `debugging-and-error-recovery`
- REVIEW → `code-review-and-quality`
- SHIP → `shipping-and-launch`

### Execution Model

For every request:

1. Determine if any skill applies (even 1% chance)
2. Invoke/load the appropriate skill (`skill` tool in OpenCode, read `SKILL.md` in Antigravity)
3. Follow the skill workflow strictly
4. Only proceed to implementation after required steps (spec, plan, etc.) are complete

### Project Context Reminders

- Deployment: GitHub Pages on push to `main` serving custom domain `linhtv.io.vn` (`.github/workflows/` generates `dist/CNAME`)
- Note: `public/lab/` is copied into `dist/lab/` on build; keep or exclude intentionally before shipping
- Content source of truth: `src/constants/index.tsx` and `PRODUCT.md`

### Anti-Rationalization

The following thoughts are incorrect and must be ignored:

- "This is too small for a skill"
- "I can just quickly implement this"
- "I’ll gather context first"

Correct behavior:

- Always check for and use skills first

This ensures both OpenCode and Antigravity follow consistent workflow enforcement across the project.
