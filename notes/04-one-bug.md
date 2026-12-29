# 04 · Why does an empty list have one item?

When the last person on the team signs off, even a tiny bug can be hard to explain. Ghost asks the developer to say what they expected before making another change. On the desk, the ESP32 displays prompts. Here, the browser adds an editable example so anyone can try the idea.

## Try the experiment

Open [index.html](../index.html) from a local copy. No package install or account is needed to use it.

1. Leave the starting count at **1**. The empty list returns one and the one-item list returns two.
2. Say what the empty list should return and work through the first three prompts. The same excess appears even when the loop never runs.
3. Change the highlighted value to **0**. Editing clears the earlier results. Select **Run tests**.
4. Explain why both cases now pass. Start a focus session or open **My bug** for five prompts about your own work.

![Browser exercise after editing the counter and rerunning both cases](../evidence/04/fixed.png)

The example is deliberately seeded. The test runner executes a fixed counting loop with a numeric starting value. It never evaluates arbitrary code. Personal notes live in the page and can be cleared. The guide works from a local folder with the network disconnected.

## What changed with Codex

I used Codex to turn a five-prompt debugging guide into a reproducible browser exercise and to improve the small device screen. The microcontroller draws a skyline, a companion and progress markers using primitives in its existing strip renderer. Home → Mentor → Debug still works. The Contest page also opens the guide directly.

A separate firmware regression involved a synthetic AI reply whose actions field contained an object where an array was expected. A host assertion caught the malformed reply getting through. The updated validator rejects the entire invalid batch before dispatch. The browser example and the firmware regression are separate cases.

## Evidence and limits

- Chrome ran the exercise offline at widths of 320, 390, 800, 1024 and 1440 pixels. The checks covered retries, the starting values −1, 0, 1 and 2, clearing a personal note, timer completion and a breathing pause. The clock was advanced in the browser check.
- [First prompt](../evidence/04/guide.png) · [Passing cases](../evidence/04/fixed.png) · [Phone notebook](../evidence/04/mobile.png)
- The ESP32 work extends existing desk-companion firmware. The owner dashboard extends a licensed starter. Neither is included in this public implementation. The earlier cloud and dashboard samples used simulated services.
- A physical run of the integrated build and independent developer trials are still pending. The browser results tell us the exercise works. They do not measure how much time a person saves.
