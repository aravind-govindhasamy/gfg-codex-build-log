# Ghost Companion · A desk ghost that drives

**GFG × OpenAI Build with Codex** · Module 21 · ESP32-S3-BOX-3

**[Watch the 75-second film](https://ghost.budeglobal.in/#film)** · [Open the interactive build log](https://aravind-govindhasamy.github.io/gfg-codex-build-log/) · [Film notes and six screenshots](notes/07-contest-film.md)

**Codex Evidence Pack:** [Download PDF](evidence/08/Ghost_Companion_Codex_Evidence_Pack.pdf) · [Download ZIP with activity ledgers](evidence/08/Ghost_Companion_Codex_Evidence_Pack.zip) · [Methodology and verification](notes/08-codex-evidence-pack.md)

[![Play the illustrated film. Ghost responds to a voice command beside a six-wheel rover on a stand.](evidence/07/ghost-module-21.jpg)](https://ghost.budeglobal.in/#film)

*Illustrated bench test · PC screen renders · English captions* · [Direct MP4](https://ghost.budeglobal.in/films/ghost-module-21.mp4)

| [FastAPI Starter](https://ghost.budeglobal.in/fastapi-starter) | [Bude Made Shop](https://ghost.budeglobal.in/bude-made-shop) | [CircuitDigest Cloud](https://ghost.budeglobal.in/circuitdigest-cloud) |
| --- | --- | --- |
| [![Starter demo dashboard](evidence/07/fastapi-starter-1.webp)](https://ghost.budeglobal.in/fastapi-starter) | [![Moon lamp in the storefront](evidence/07/bude-made-shop-1.webp)](https://ghost.budeglobal.in/bude-made-shop) | [![Public IoT platform overview](evidence/07/circuitdigest-cloud-1.webp)](https://ghost.budeglobal.in/circuitdigest-cloud) |

Ghost keeps track of reminders and focus sessions at your desk. It recognises 359 phrases offline and sends open-ended questions to a Jetson Orin NX. Say “rover forward” to request a short move from a six-wheel rover. Say “rover stop” or tap Ghost’s face to stop it.

**[Explore the homepage](https://ghost.budeglobal.in/)** · [Voice and rover](https://ghost.budeglobal.in/#drive) · [Cloud and SOS](https://ghost.budeglobal.in/#cloud) · [Games](https://ghost.budeglobal.in/#games) · [Hardware](https://ghost.budeglobal.in/#parts) · [46 screens](https://ghost.budeglobal.in/#screens)

![Ghost showing the forward command on its face](evidence/06/rover-face.png) ![Rover panel with a large STOP button](evidence/06/rover.png)

*Device preview · PC render · Sample values*

On 30 December 2026, the rover responded to voice commands and both stop controls with its wheels raised. Floor driving and outdoor return remain untested. CircuitDigest Cloud can acknowledge an SOS alert. Delivery to a person depends on a configured automation and remains unverified.

**From Bude Made** &nbsp; [FastAPI Starter](https://starter.budeglobal.in/) for FastAPI and React apps &nbsp;·&nbsp; [Bude Made Shop](https://shop.budeglobal.in/) for 3D prints and handmade gifts from independent makers across India.

## Try the separate Debug build in a minute

**[Try the live demo](https://ghost.budeglobal.in/#demo)** · [Browse 46 ESP32 screens](https://ghost.budeglobal.in/#screens) · [Take notes and focus](https://ghost.budeglobal.in/#daily-life)

The [React homepage](https://ghost.budeglobal.in/) brings the whole walkthrough together. No account, API key or hardware is needed.

- **Debug** the deliberately broken counter. Edit line 2 and run both cases locally.
- **My bug** lets you bring your own problem. Describe one small experiment in your own words. Reload to clear your notes.
- **Focus** starts a quiet timer. You can also pause for a breath.

[What changed with Codex](notes/04-one-bug.md) · [See both cases pass](evidence/04/fixed.png) · [Phone layout](evidence/04/mobile.png)

## What runs where

| Surface | What it does |
| --- | --- |
| Debug build | The offline Mentor → Debug guide displays prompts. The developer controls the editor. A physical demonstration of this build is pending. |
| Browser | This repository runs the interactive example, session notes and timer independently of the hardware. |
| Optional owner dashboard | Pair devices, choose a mode and review an optional OpenAI draft before saving. The licensed dashboard stays private; the separate Debug build firmware source is being published at `ghost-companion` *(pending)*. |

[The React homepage](notes/06-react-home.md) · [How we built the screen guide](notes/05-screen-guide.md) · [Phone view](evidence/05/mobile.png)

![Ghost Companion screen guide with a PC render of the device](evidence/05/tour.png)

<!-- screen-guide -->
## ESP32 screen guide

Explore [all 46 screens on the React homepage](https://ghost.budeglobal.in/#screens). Select a preview to enlarge it or use the group links to jump between sections. On GitHub, select a screen name below to see its full 320 × 240 PC render.

The separate Debug build has **Debug** and **Sensors**. Module 21 revision **3c7f956** adds **Arcade**, **Red Chip**, **Flirt**, **SOS** and **Rover**, and runs on our BOX-3. The previews are PC renders with sample data.

<details>
<summary><strong>Essentials</strong> · Debug build · 8 previews</summary>

| Screen | How to get there | Controls and behaviour |
| --- | --- | --- |
| [Ghost Companion](evidence/05/face.png) | Wake the BOX-3 | Tap the three lines at the bottom left, long-press the face or press the red circle to open Home. On menu pages the arrow goes back and × returns to Ghost. |
| [Home](evidence/05/home.png) | Face → Menu | Check the time, next reminder and daily focus goal. Tap the ring for Progress, the sliders for Settings or one of the eight tiles to open a tool. |
| [Contest](evidence/05/contest.png) | Home → Contest | Open the offline Debug guide in one tap. See the room opens the simulated desk scene and Talk to me starts a conversation. |
| [Chat](evidence/05/chat.png) | Home → Chat | Read what Ghost heard and its reply. Talk to me starts a turn. Copy me plays back your words. Choose Phrases only for local commands. Free talk can send audio to your configured service. |
| [Listening](evidence/05/listen.png) | Chat → Talk to me | Speak while the green bars are visible. Try a short command such as “start focus”. The listening indicator shows when Ghost is waiting for speech. |
| [Thinking](evidence/05/think.png) | After a spoken request | Let Ghost finish processing. Open Chat to check what it heard and read the reply if the speaker is muted. |
| [Room](evidence/05/room.png) | Home → Room | Control a simulated lamp, plug and three fan speeds. Set colour and brightness or choose Focus, Relax, Sleep or All off. With focus links the scene to your timer. |
| [Sensors](evidence/05/sensors.png) | Room → Sensors | Check temperature, humidity, light and presence. Dashes mean no reading is available. The dock and optional light sensor determine which values appear. |

</details>

<details>
<summary><strong>Debug</strong> · Debug build · 6 previews</summary>

| Screen | How to get there | Controls and behaviour |
| --- | --- | --- |
| [Mentor](evidence/05/mentor.png) | Home → Mentor | Get a daily prompt. Another changes the card. Choose Cheer me up, I’m stuck, Decide or Too much for recorded support. Tap Debug to work through a bug. |
| [01 · Expect](evidence/05/expect.png) | Mentor → Debug | Pick one tiny test case and say what should happen. For an empty list, the counter should return zero. Tap Next to compare. |
| [02 · Observe](evidence/05/observe.png) | Debug → Step 2 | Run the case yourself and name the first difference. If the empty list returns one, the count is already high before the loop runs. |
| [03 · Trace](evidence/05/trace.png) | Debug → Step 3 | Follow the value one line at a time. Check the starting count before changing the loop. Use Back to revisit the observation or Breathe for a pause. |
| [04 · Try](evidence/05/try.png) | Debug → Step 4 | Change just the starting count from one to zero in the browser demo. Run the same two tests again. The BOX-3 displays prompts while you control the editor. |
| [05 · Reflect](evidence/05/reflect.png) | Debug → Step 5 | Write down the cause and the case that caught it. Keep the empty list as a regression test. Tap Done to finish. |

</details>

<details>
<summary><strong>Daily life</strong> · Debug build · 12 previews</summary>

| Screen | How to get there | Controls and behaviour |
| --- | --- | --- |
| [Focus](evidence/05/focus.png) | Home → Focus | Pick 15, 25, 45 or 60 minutes and press Start. The line below the timer shows today’s minutes and distractions. |
| [Active session](evidence/05/session.png) | Focus → Start | Watch the countdown ring. Tap I drifted to count a distraction without restarting. End session stops the timer. |
| [Focus face](evidence/05/ring.png) | Active session → × | Keep the countdown around Ghost while you work. The bottom bar shows the remaining time and drift count. Reopen Focus to manage the session. |
| [Check in](evidence/05/check-in.png) | Home → Check in | Choose Low, Okay or Good to get a suggested 15, 25 or 45 minute session respectively. Start that timer or choose Breathe. |
| [Breathe](evidence/05/breathe.png) | Check in → Breathe | Follow the expanding and shrinking ghost through the inhale and exhale cues. You can also start a breathing break from Debug or Support. |
| [Progress](evidence/05/progress.png) | Home → Progress | Compare seven days of focus against the dotted goal line. Today is on the right. Below the chart are your streak, weekly minutes and lifetime total. |
| [My day](evidence/05/day.png) | Home → My day | Use Auto for routine reminders, More for additional tasks and the plus or minus buttons to change a time. Water repeats every 30 minutes to four hours. |
| [Reminders](evidence/05/reminder.png) | When a task is due | Tap Done to mark a task complete or Later to be asked again in ten minutes. For water, Done adds a glass and starts the next interval. |
| [Support](evidence/05/support.png) | Home → Support | Choose a feeling or situation to hear a recorded response. The bottom row opens Breathe, Focus or the Need help contact card. |
| [Companion settings](evidence/05/companion.png) | Home → Sliders | Choose check-in frequency, water and stretch prompts, Free talk or Phrases only and a daily focus target of 25, 50, 100 or 150 minutes. |
| [Device settings](evidence/05/device.png) | Settings → Device | Set sound style, volume and screen brightness. Raise the volume from zero to hear Ghost. Choose Night, Sage or Dusk for the menu colours. |
| [Sleep](evidence/05/sleep.png) | Quiet hours | The sleeping face leaves the clock visible. Use the menu to return to Home and check your schedule. |

</details>

<details>
<summary><strong>New modes</strong> · Module 21 · 3c7f956 · 3 previews</summary>

| Screen | How to get there | Controls and behaviour |
| --- | --- | --- |
| [Extended Home](evidence/06/extended.png) | Face → Menu | Module 21 adds a third row. Arcade opens the full menu. Fly, SOS and Clock skip directly to those pages. On a box set up for the rover, Rover takes the place of Clock. The five Debug prompts and Sensors are in the separate Debug build. |
| [Chat modes](evidence/05/modes.png) | Home → Chat | Choose Calm for regular replies, Play for jokes or Flirt for playful compliments. Flirt is a chat mode. Red opens its own Red Chip settings. Select Calm to switch back. |
| [Red Chip](evidence/05/red.png) | Chat → Red | Choose Soft for gentle teasing or Savage for a sharper reply. Hell and All include strong language. Tap Start Red Chip to begin or Copy me for a higher-pitched replay. |

</details>

<details>
<summary><strong>SOS and Rover</strong> · Module 21 · 3c7f956 · 5 previews</summary>

| Screen | How to get there | Controls and behaviour |
| --- | --- | --- |
| [Support in module 21](evidence/06/support.png) | Home → Support | Choose a feeling or situation to hear a recorded response. The bottom row opens Breathe, Focus or SOS. |
| [SOS](evidence/06/sos.png) | Home → SOS | Press the red button to raise an alert in CircuitDigest Cloud. Nobody is told until the owner adds an automation there, by WhatsApp, SMS or email. It needs Wi-Fi and does not replace a phone call in an emergency. |
| [SOS sent](evidence/06/sos-sent.png) | SOS → After a press | SENT appears only after the cloud confirms the alert. It does not mean that somebody has read it. Without a connection the box keeps trying for ten minutes and says so. I am safe now clears the alert. |
| [Rover on the face](evidence/06/rover-face.png) | While the rover drives | An arrow shows the direction and the line beside it the speed, whoever is driving. Touch the face to stop the rover. |
| [Rover](evidence/06/rover.png) | Home → Rover | A large STOP, the battery, the quality of the position, Go home and Photo. Say “rover forward”, “rover left” or “rover stop” from the face. The box does not listen on this page. The values shown are examples. |

</details>

<details>
<summary><strong>Arcade</strong> · Module 21 · 3c7f956 · 12 previews</summary>

| Screen | How to get there | Controls and behaviour |
| --- | --- | --- |
| [Arcade menu](evidence/05/arcade.png) | Home → Arcade | Choose a tile or swipe between pages. Tap the top bar to reopen the grid, Home to return to the companion menu or × to exit. Listening pauses while Arcade is open. |
| [Drive](evidence/05/drive.png) | Arcade → Drive | Watch simulated left and right drive power, speed and turning as game commands arrive. The trail estimates the path. No physical motors are driven. |
| [Talk](evidence/05/talk.png) | Arcade → Talk | Tap the face to hear Ghost or see a short joke. This is the Arcade character screen. Exit Arcade to use the listening controls in Chat. |
| [Battle](evidence/05/battle.png) | Arcade → Battle | Track game score, level, armour, targets cleared and shot accuracy. Watch for hit feedback as the connected game updates. |
| [Sounds](evidence/05/sounds.png) | Arcade → Sounds | Tap any of ten sound pads, from Horn and Siren to Won and Lost. Set the speaker level in Arcade settings if the box is quiet. |
| [Map](evidence/05/map.png) | Arcade → Map | Compare estimated distance driven with displacement from the start. Follow the trail and tap Clear to reset the route. This is a simulation. |
| [Motion](evidence/05/motion.png) | Arcade → Motion | Tilt the box to move the level indicator. The readouts show tilt angle, hardest bump and turning speed. |
| [Clock](evidence/05/clock.png) | Home → Clock | Read the time and date. Press Start to time a run, Stop to pause it and Reset to clear the stopwatch. |
| [Network](evidence/05/network.png) | Arcade → Network | Compare signal strength with the incoming command rate. A connected network can still show no commands when the game is idle. The preview uses sample values. |
| [System](evidence/05/system.png) | Arcade → System | Check uptime, restart reason, frame rate and available memory. Look at the last warnings when a game slows down or restarts. |
| [Arcade settings](evidence/05/arcade-settings.png) | Arcade → Settings | Choose the speaker level and display brightness. Toggle greetings and engine sound independently. Reminders and timers can still interrupt Arcade. |
| [Fly](evidence/05/fly.png) | Home → Fly | Connect the companion game, then tilt the BOX-3 to steer. Hold Fire to shoot and double-tap for a barrel roll. The stick and connection indicator show what the game receives. |

</details>

<!-- end-screen-guide -->

## Offline workshop archive

The original workshop exercise is preserved here so you can reproduce the earlier captures offline. Run `npm run bundle` with Node 22 or newer. GitHub Pages publishes only the reviewed files in `build/site/`. The [Ghost homepage](https://ghost.budeglobal.in/) is a separate React app.

For an offline handout, open `build/Ghost-Companion.html`. The browser exercise, tour, fonts and artwork are embedded. The film streams from the Ghost homepage. Playing it or visiting external sites requires a connection.

Edit the screen descriptions in [screens.js](screens.js) and run `npm run guide` to refresh the tables. Keep the font licences in [brand](brand/) with the assets.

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

## Source code

The companion projects are split into standalone public repositories under the `BUDEGlobalEnterprise` organisation *(links marked **pending** until those repositories are published)*:

| Repository | What it contains | Status |
| --- | --- | --- |
| [zeus-dogfight](https://github.com/BUDEGlobalEnterprise/zeus-dogfight) | Zeus Dogfight browser plane game (pure JS sim + Three.js, procedural audio) | **Pending** |
| [ares-arcade](https://github.com/BUDEGlobalEnterprise/ares-arcade) | Ares Arcade 100-level browser tank game (static build, local saves) | **Pending** |
| [ghost-companion](https://github.com/BUDEGlobalEnterprise/ghost-companion) | Debug build ESP32-S3-BOX-3 firmware source (no voice packs; Module 21 is separate) | **Pending** |

The optional owner dashboard uses a commercial starter licence and remains **private**. This public journal remains at [aravind-govindhasamy/gfg-codex-build-log](https://github.com/aravind-govindhasamy/gfg-codex-build-log).

## Reproduce the checks

With Node.js 22 or later, npm and Google Chrome installed, run the following in the repository folder.

```sh
npm ci
npm test
npm run evidence
```

The browser suite checks the guide at five widths and the original sketches at three widths. With FFmpeg on the path, `npm run record` reruns the checks and refreshes the evidence for this experiment. It captures only the local page in an isolated browser. The orange outline shows the next control. Raw frames stay in the ignored `.capture/` folder. Review the output before committing.
