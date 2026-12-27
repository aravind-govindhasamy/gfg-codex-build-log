# 02 · A companion that knows when to be quiet

27 December 2026 · Integration prototype

The direction changed after exploring browser sketches. The everyday problem is starting a routine without reaching for a distracting phone. The first desk trial will test whether a small physical companion helps someone begin, then stays out of their way.

## Starting point

Two existing ESP32 projects supplied an animated ghost, offline phrases, touch and motion, tasks, local timers and recorded voices. An existing licensed FastAPI and Supabase starter supplied account management, a React dashboard and usage limits. The public journal keeps their source private.

## New work with Codex

- Merged 32 selected playful ghost recordings into the calm pack. Added play and calm voice switches, repeat-tap reactions and a one-shot “ask the ghost” response. The original adult roast tiers and persistent argument were left out.
- Added an owner page for pairing, credential replacement, unpairing, mode changes and editable notes. The preview portraits use the firmware renderer.
- Added per-owner database policies, a device-only sync operation, stale-edit protection and an optional OpenAI draft endpoint. Only an explicit draft action sends a writing prompt and tone. The box keeps its microphone stream local.
- Added a separate network task with TLS verification, time sync and retry backoff. A profile acknowledgement records configuration progress. It cannot prove someone read a message.

## Checks completed

| Check | Result |
| --- | --- |
| Combined PC firmware suite | Passed with 466 clips, 244 phrases, 1,552 seconds of recorded speech |
| ESP32-S3 cross-compilation | Behavior test, face and menu objects compiled. Hardware entry point and networking await ESP-IDF |
| Backend tests | 40 passed, 32 skipped without test Supabase |
| Temporary PostgreSQL | Owner isolation, access grants, stale acknowledgement, note expiry and key rotation passed with simulated Supabase roles |
| React | Production build passed. Four inherited lint warnings remain |
| Browser | Desktop and phone layouts checked. Preview verified the draft stayed local to the editor until explicit save |

[Desktop screenshot](../evidence/02/companion.png) · [Phone screenshot](../evidence/02/mobile.png) · [Compressed recording](../evidence/02/companion.gif)

The eight-second recording uses a synthetic account, device and AI result. No live OpenAI call, cloud deployment or board flash was performed. Next trial on a spare BOX-3 will cover offline focus, reconnect, stale credentials and a reviewed note on the physical screen.
