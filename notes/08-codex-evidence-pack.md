# 08 — Codex evidence pack

**31 December 2026 · IST (UTC+05:30)**

- [Submission-ready evidence report (PDF)](../evidence/08/Ghost_Companion_Codex_Evidence_Pack.pdf)
- [Complete evidence pack with machine-readable ledgers (ZIP)](../evidence/08/Ghost_Companion_Codex_Evidence_Pack.zip)

Codex helped assemble a reviewer-safe record of the contest development process, from workshop preparation to the ESP32 integration, public browser demo, screen guide, film and release preparation. The report distinguishes the earlier workshop and Debug build from the Module 21 contest entry. Imported features are credited to their baseline.

## Recorded activity

| Scope | Direct sessions | Turns | Indexed messages | Recorded tokens |
| --- | ---: | ---: | ---: | ---: |
| Contest development | 3 | 29 | 198 | 156,898,246 |
| Workshop (separate) | 1 | 24 | 94 | 20,412,379 |
| Combined direct sessions | 4 | 53 | 292 | 177,310,625 |

The archive also accounts separately for 18 automated review turns. Per-turn model, effort, timing, token and outcome metadata are provided where recorded. Cached input is included in total tokens. Two direct turns have no recorded token usage; failed or interrupted work is not counted as success. Message events are indexed with non-verbatim topic tags, not published chat transcripts.

## Reproduce the checks

- Run `npm run evidence` and `npm test` from this journal. The December 31 check recorded 121 files, 126 links and zero evidence errors before the pack was added, and all browser tests passed.
- The private integration's offline host check recorded seven updater tests, passing C++ shared logic, 55 passing API tests (32 skipped), and passing lint and TypeScript checks. No hardware is flashed by that check.
- The reviewed archive contains only this PDF, tabular activity and capability ledgers, selected Git milestones, verification metadata and a methodology readme. No raw session exports, recordings, provisioning files or licensed source are included. Only this exact archive fingerprint is allowed by the journal preflight; all other archives remain blocked.

The downloadable artifacts are fixed snapshots of the accessible records at preparation. Their checksums are:

| Artifact | SHA-256 |
| --- | --- |
| PDF | `0d0745692267e866025e7e24930c07caa216f9e9166074592e096c6a9b9fef8c` |
| ZIP | `72fb76989f11972963669b811472b2dbeaa95640b3d47e864e8d99f39f729360` |

## What remains unverified

Historical local records do not establish uninterrupted work duration, full account-level history or billing costs. Token metadata for the current conversation is unavailable. PC tests and illustrated media do not establish physical ESP32 reliability. The wheels-raised Module 21 voice-and-stop trial does not establish floor driving, outdoor return or SOS delivery to a person. Full ESP-IDF firmware build and the separate Debug build's physical demonstration remain unverified.
