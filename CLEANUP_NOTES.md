# Cleanup Notes

This is a summary of what was reorganized in this pass, why, and — just as
important — what was deliberately **left untouched**. No application code,
component logic, styling, or UI behavior was modified. Only file/folder
placement and hygiene.

## What this project actually is

This repo is a fork/rebrand of **Hermes Desktop** (`NousResearch/hermes-agent`,
MIT licensed) — you can see this in `README.md`, `AGENTS.md`, and the
`@nous-research/ui` dependency. The `electron/`, `src/`, `scripts/`, and `e2e/`
folders are the **original upstream structure**, and it's already organized
well (Electron main process, IPC handlers under `electron/handlers/`, a
domain-driven `src/` for the React renderer, a real Playwright e2e suite,
etc.). None of that was reorganized — it didn't need to be, and restructuring
it would risk changing behavior, which you asked me not to do.

The actual mess was almost entirely at the **repo root**, from one-off
AI-generated patch scripts that were run once and then never cleaned up.

## What moved

### `_dev-archive/legacy-patch-scripts/` (40 files)
Every `fix-*.cjs`, `add-*.cjs`, `update-*.cjs`, `replace-*.cjs`, plus
`move-bg.cjs`, `side-by-side.cjs`, `restore-sphere.cjs`, `apply-fixes.cjs`,
and `generate-keys-ui.cjs`. These are one-time Node scripts (e.g.
`fix-zindex.cjs` does a single `String.replace` on `src/IndexRoot.tsx`) that
were run manually and abandoned in the root. None of them are referenced by
any `npm run` script, so they weren't part of the build — just clutter. Their
effects are already baked into the current source, so nothing is lost by
moving them out of the way; they're archived, not deleted, in case you want
to see the edit history they represent.

Two pairs were duplicates from iterative attempts (`fix-header.cjs` /
`fix-header.js`, `update-about-tab.cjs` / `update-about-tab.js`) — one of each
pair had a broken template-literal escape. Both are archived together.

### `_dev-archive/orphaned-assets/`
`preview-demo.html` and `pr-assets/` — not referenced anywhere in the app,
build config, or docs. Archived rather than deleted in case they're useful.

## What was removed (not archived)

- **`build/`** — this is a *generated* directory (`scripts/write-build-stamp.mjs`
  writes `build/install-stamp.json` on every `npm run build`; `build/electron-types`
  is compiled output). It was accidentally committed. It's now in `.gitignore`
  and will regenerate automatically the next time you run `npm run build` or
  `npm run dist*`.
- **`.codex/`** (17 MB) — a hidden local cache directory of npm package
  tarballs left behind by the Codex CLI tool. Pure local tool cache, not
  source, and not something that should ever be committed. Also gitignored
  now.
- **`storage/*.json`** — this held real runtime data written by *your* local
  dev run, including your actual machine path
  (`E:\Projects\ui test\hermes-agent\apps\desktop\jarvis_data`). It's
  regenerated automatically by `electron/handlers/profiles/*.ts` on first run
  (they `mkdirSync` it if missing), so deleting it is safe — and it shouldn't
  be in version control anyway, both for hygiene and because it can leak your
  local file paths. Also added to `.gitignore`.

## What I deliberately did NOT touch

- **`electron/main.ts` (≈11,000 lines)** — this is large, but I checked for
  duplicate function names and duplicate `ipcMain.handle` channels and found
  none. It appears to be the original upstream file, not corrupted. Splitting
  it up is a legitimate future refactor, but it's a substantial, risky change
  I didn't want to make unasked and unverified.
- **Branding** (`package.json` name/appId/author, README references to
  "Hermes Desktop") — this is inconsistent (`nova-ai` / `NOVA Desktop` next to
  `com.jarvis.ai` / "JARVIS Team" / Nous Research's maintainer email), but
  fixing it touches window titles, the About panel, and installer metadata —
  all UI-facing — so I left it exactly as-is per your instruction not to
  change the UI. Happy to do a consistent rename pass as a separate task if
  you want one.
- **No `LICENSE` file** is present even though `README.md` states MIT. Since
  this is a fork of an MIT-licensed project, you'll want to keep a license
  file and attribution in place — worth adding back if it's missing on
  purpose vs. by accident.
