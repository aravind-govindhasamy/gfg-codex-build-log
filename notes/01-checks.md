# 01 · Interaction checks and capture log

27 December 2026 · Windows · Chrome 159 · Node.js 23.11.0 · Playwright Core 1.66.1 · FFmpeg 9.0.2

Codex built the sample interactions, exercised them in Chrome, and recorded the project viewport. The captures show scripted interactions with the running sketches. No personal documents or user study data were used.

## Results

| Browser viewport | Repair sequence and back | Grocery allocations | Departure schedules | Layout and reset |
| --- | --- | --- | --- | --- |
| 1240 × 780 | Pass | 27/27 | 2/2 | Pass |
| 390 × 844 | Pass | 27/27 | 2/2 | Pass |
| 320 × 640 | Pass | 27/27 | 2/2 | Pass |

The [browser checks](../tools/check.mjs) also verified that a repair in progress survived switching between sketches. No page exceptions were reported. Phone widths were simulated in desktop Chrome. Device testing, user trials and the competition submission remain open.

## Reviewed media

| Sketch | Screenshot | GIF | Duration | GIF bytes |
| --- | --- | --- | --- | ---: |
| Repair Rewind | [PNG](../evidence/01/repair.png) | [33 frames](../evidence/01/repair.gif) | 8.25 s | 76,663 |
| Fair Cart | [PNG](../evidence/01/cart.png) | [33 frames](../evidence/01/cart.gif) | 8.25 s | 51,254 |
| Leave By | [PNG](../evidence/01/leave.png) | [24 frames](../evidence/01/leave.gif) | 6 s | 48,057 |

Screenshots are 1240 × 780. GIFs are 868 × 546 at four frames per second. FFmpeg uses a 128-color palette and compresses unchanged regions. The three GIFs together occupy 175,974 bytes. Each screenshot and each interaction state was visually reviewed before publication.
