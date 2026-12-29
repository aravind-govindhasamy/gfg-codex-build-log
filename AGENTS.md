# Public Build with Codex journal

This repository contains public evidence. The offline guide opens at index.html. The original idea desk in sketches.html is an earlier experiment. The Ghost Companion dashboard and device run separately.

- Use $journal-evidence for a new milestone, release review or contest write-up. Keep notes in notes/ and reviewed captures in the matching numbered evidence/ folder.
- Run `npm run evidence` to check tracked and new journal files for missing local Markdown links, references outside the repository and common private artifacts. Review images and GIFs visually too. The check cannot establish that a hardware claim is true or detect every secret.
- After changes to the guide or idea desk, run `npm test` with Node 20+, npm dependencies and Chrome. It covers five screen sizes for Ghost and three for the idea desk. `npm run record` replaces the first evidence set using FFmpeg.
- Label simulations, PC renders and device captures accurately. Never copy private source, archives, pairing images, raw logs, voice packs or personal telemetry into this repo. Publishing a public post or entry is separate from preparing local changes.
