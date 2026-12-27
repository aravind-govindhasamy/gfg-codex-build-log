# Ghost Companion · Build with Codex

**Selected direction · ESP32-S3-BOX-3**

An offline desk ghost helps you start a task, makes a joke when invited and gives you quiet during focus time. An optional owner dashboard can draft a short note with OpenAI for you to edit before sending.

![Owner dashboard with a simulated device and simulated OpenAI response](evidence/02/companion.gif)

[Integration notes and test results](notes/02-companion.md) · [Desktop](evidence/02/companion.png) · [Phone width](evidence/02/mobile.png)

The recording shows the working React controls with simulated device and AI responses. Hardware testing is pending. This public journal contains reviewed evidence and the earlier sketches. The combined source and licensed starter remain private.

## CircuitDigest Cloud · Did the ghost actually change?

Request 80% brightness and watch the last reading stay at 60% until the next device sample. This preview uses simulated MQTT device data, cloud responses and usage counters.

![Ghost Companion cloud controls and sample account limits](evidence/03/circuitdigest.gif)

[Cloud integration notes](notes/03-circuitdigest.md) · [Desktop](evidence/03/circuitdigest.png) · [Phone](evidence/03/circuitdigest-mobile.png)

## Earlier idea desk

Three initial sketches explored everyday problems before the hardware direction was chosen.

**Try the sketches** by downloading the [project ZIP](https://github.com/aravind-govindhasamy/gfg-codex-build-log/archive/refs/heads/main.zip), extracting it and opening [index.html](index.html) in a browser. They run offline with sample data. Nothing is saved after a reload.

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
```

With FFmpeg on the path, `npm run record` reruns the checks and refreshes the evidence for this experiment. It captures only the local page in an isolated browser. The orange outline shows the next control. Raw frames stay in the ignored `.capture/` folder. Review the output before committing.

## Earlier recommendation

Repair Rewind was the first idea proposed for a user trial. The project has since moved to the ESP32 companion.
