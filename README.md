# Build with Codex · Idea desk

Three small, interactive sketches for the GeeksforGeeks one-month challenge. The first question is which everyday problem is worth a month of work.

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

## Next experiment

Try **Repair Rewind** with three real steps and measure how much time it takes to document them. If recording each step gets in the way, try one photo with numbered pins. The competition entry is still open for selection.
