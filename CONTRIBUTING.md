# Contributing to the Build with Codex Journal

Thanks for contributing to this public evidence journal!

## Setup

Requires **Node.js 22+**, npm, and Google Chrome (for Playwright browser checks).

```sh
npm ci
npm run evidence
npm test
```

## Editing guidelines

- Keep historical entries under `notes/` and captured assets under `evidence/` intact unless fixing an explicit factual typo. Label PC renders, simulations, and real hardware captures clearly.
- Edit screen descriptions in `screens.js` and regenerate the `README.md` tables with `npm run guide` (checked by `node tools/readme.mjs --check`).
- Never commit private source code, pairing files, raw logs, voice packs, API keys, or commercial starter code.
- Keep font licences in `brand/` alongside the font files.

## How to propose a change

1. Fork the repository and create a branch from `main`.
2. Run `npm run evidence` and `npm test` locally.
3. Open a pull request describing what changed and confirming which checks ran (and whether any images or claims were visually reviewed).

## Good first issues

These come from real gaps in this repository:

1. **Install Playwright Chromium in `.github/workflows/ci.yml` if runners lack Chrome** — `npm test` invokes `tools/mentor.mjs`, `tools/screens.mjs`, and `tools/check.mjs` with Google Chrome; verify whether `ubuntu-latest` has the expected browser binary or install Chromium explicitly in CI.
2. **Add `pending` link checker exemption or status flag in `README.md` after launch** — Once `zeus-dogfight`, `ares-arcade`, and `ghost-companion` are published under `BUDEGlobalEnterprise`, remove the `*(pending)*` notes and verify each link returns HTTP 200.
3. **Add keyboard navigation tests for `index.html` and `sketches.html`** — `tools/check.mjs` tests viewports and controls, and adding focus-order / Escape-key checks would improve accessibility coverage.
4. **Check `brand/` font files match their `*-LICENSE.txt` entries automatically** — Extend `tools/evidence.mjs` to fail if a `.woff2` file is added to `brand/` without a corresponding licence file.
