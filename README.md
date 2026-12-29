# Ghost Companion · One bug at a time

**GFG × OpenAI Build with Codex** &nbsp;·&nbsp; Offline mentor for the ESP32-S3-BOX-3

It’s 1:17 a.m. The last teammate has signed off. An empty list somehow has one item. Ghost asks, “What did you expect?” You pick a single line to change and run the test yourself.

![Ghost debugging guide and editable JavaScript example in a browser](evidence/04/guide.png)

## Try it in a minute

[Download the repository](https://github.com/aravind-govindhasamy/gfg-codex-build-log/archive/refs/heads/main.zip), extract it and open **[index.html](index.html)** in a browser. No server, login or API key is needed.

- **Debug** the deliberately broken counter. Edit line 2 and run both cases locally.
- **My bug** lets you bring your own problem. Describe one small experiment in your own words. Reload to clear your notes.
- **Focus** starts a quiet timer. You can also pause for a breath.

[What changed with Codex](notes/04-one-bug.md) · [See both cases pass](evidence/04/fixed.png) · [Phone layout](evidence/04/mobile.png)

## What runs where

| Surface | What it does |
| --- | --- |
| Desk companion | The offline Mentor → Debug guide displays prompts. The developer controls the editor. A physical demonstration of the current build is pending. |
| Browser | This repository runs the interactive example, session notes and timer independently of the hardware. |
| Optional owner dashboard | Pair devices, choose a mode and review an optional OpenAI draft before saving. The licensed dashboard and firmware sources stay private. |

## Earlier owner dashboard prototype

![Owner dashboard with a simulated device and simulated OpenAI response](evidence/02/companion.gif)

[Integration notes and test results](notes/02-companion.md) · [Desktop](evidence/02/companion.png) · [Phone width](evidence/02/mobile.png)

The recording shows React controls with simulated device and AI responses. Hardware testing is pending.

## CircuitDigest Cloud · Did the ghost actually change?

Request 80% brightness and watch the last reading stay at 60% until the next device sample. This preview uses simulated MQTT device data, cloud responses and usage counters.

![Ghost Companion cloud controls and sample account limits](evidence/03/circuitdigest.gif)

[Cloud integration notes](notes/03-circuitdigest.md) · [Desktop](evidence/03/circuitdigest.png) · [Phone](evidence/03/circuitdigest-mobile.png)

## Earlier idea desk

Three initial sketches explored everyday problems before the hardware direction was chosen.

**Try the sketches** by downloading the [project ZIP](https://github.com/aravind-govindhasamy/gfg-codex-build-log/archive/refs/heads/main.zip), extracting it and opening [sketches.html](sketches.html) in a browser. They run offline with sample data. Nothing is saved after a reload.

[Discovery notes](notes/01-discovery.md) · [Test log](notes/01-checks.md) · [Screenshots and compressed GIFs](evidence/01/)

## 01 · Repair Rewind

Where did the long screws go? Walk backward through a sample mouse repair. The highlighted holes change as each step is completed. **Back** lets you double-check the last step.

![Repair Rewind highlights each pair of holes, then the battery cover](evidence/01/repair.gif)

[Still image](evidence/01/repair.png) · This illustration is fictional. A future trial would let someone make their own guide from teardown photos.

## 02 · Fair Cart

A ₹500 grocery bill comes with a ₹50 discount. Assign coffee to Maya, milk to Dev and split the rice. Maya pays ₹324 and Dev pays ₹126. Tap any item’s owner to change the split.

![Fair Cart recalculates two shares and keeps the total at ₹450](evidence/01/cart.gif)

[Still image](evidence/01/cart.png) · This sample uses three fixed items and two people.

## 03 · Leave By

A wash takes 35 minutes and hanging clothes takes another 10. Packing fits inside the wash cycle. Move the departure 20 minutes earlier and see the latest start time change from 07:45 to 07:25.

![Leave By moves a morning plan earlier, then restores the original schedule](evidence/01/leave.gif)

[Still image](evidence/01/leave.png) · This sketch uses a fixed routine with no buffer for delays.

## Reproduce the checks

With Node.js 20 or later, npm and Google Chrome installed, run the following in the repository folder.

```sh
npm ci
npm test
npm run evidence
```

Run `npm run bundle` to make a single offline file at `build/Ghost-Companion.html`. It includes the original artwork, styles and JavaScript. It contains no film, private source or account details.

The browser suite checks the guide at five widths and the original sketches at three widths. With FFmpeg on the path, `npm run record` reruns the checks and refreshes the evidence for this experiment. It captures only the local page in an isolated browser. The orange outline shows the next control. Raw frames stay in the ignored `.capture/` folder. Review the output before committing.
