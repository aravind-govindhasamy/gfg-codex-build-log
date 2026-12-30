// Shared by the offline tour, its tests and the README generator.
globalThis.ghostGuide = [
  {
    "name": "Essentials",
    "build": "Debug build",
    "pages": [
      {
        "id": "face",
        "title": "Ghost Companion",
        "path": "Wake the BOX-3",
        "body": "Tap the three lines at the bottom left, long-press the face or press the red circle to open Home. On menu pages the arrow goes back and × returns to Ghost.",
        "image": "evidence/05/face.png"
      },
      {
        "id": "home",
        "title": "Home",
        "path": "Face → Menu",
        "body": "Check the time, next reminder and daily focus goal. Tap the ring for Progress, the sliders for Settings or one of the eight tiles to open a tool.",
        "image": "evidence/05/home.png"
      },
      {
        "id": "contest",
        "title": "Contest",
        "path": "Home → Contest",
        "body": "Open the offline Debug guide in one tap. See the room opens the simulated desk scene and Talk to me starts a conversation.",
        "image": "evidence/05/contest.png"
      },
      {
        "id": "chat",
        "title": "Chat",
        "path": "Home → Chat",
        "body": "Read what Ghost heard and its reply. Talk to me starts a turn. Copy me plays back your words. Choose Phrases only for local commands. Free talk can send audio to your configured service.",
        "image": "evidence/05/chat.png"
      },
      {
        "id": "listen",
        "title": "Listening",
        "path": "Chat → Talk to me",
        "body": "Speak while the green bars are visible. Try a short command such as “start focus”. The listening indicator shows when Ghost is waiting for speech.",
        "image": "evidence/05/listen.png"
      },
      {
        "id": "think",
        "title": "Thinking",
        "path": "After a spoken request",
        "body": "Let Ghost finish processing. Open Chat to check what it heard and read the reply if the speaker is muted.",
        "image": "evidence/05/think.png"
      },
      {
        "id": "room",
        "title": "Room",
        "path": "Home → Room",
        "body": "Control a simulated lamp, plug and three fan speeds. Set colour and brightness or choose Focus, Relax, Sleep or All off. With focus links the scene to your timer.",
        "image": "evidence/05/room.png"
      },
      {
        "id": "sensors",
        "title": "Sensors",
        "path": "Room → Sensors",
        "body": "Check temperature, humidity, light and presence. Dashes mean no reading is available. The dock and optional light sensor determine which values appear.",
        "image": "evidence/05/sensors.png"
      }
    ]
  },
  {
    "name": "Debug",
    "build": "Debug build",
    "pages": [
      {
        "id": "mentor",
        "title": "Mentor",
        "path": "Home → Mentor",
        "body": "Get a daily prompt. Another changes the card. Choose Cheer me up, I’m stuck, Decide or Too much for recorded support. Tap Debug to work through a bug.",
        "image": "evidence/05/mentor.png"
      },
      {
        "id": "expect",
        "title": "01 · Expect",
        "path": "Mentor → Debug",
        "body": "Pick one tiny test case and say what should happen. For an empty list, the counter should return zero. Tap Next to compare.",
        "image": "evidence/05/expect.png"
      },
      {
        "id": "observe",
        "title": "02 · Observe",
        "path": "Debug → Step 2",
        "body": "Run the case yourself and name the first difference. If the empty list returns one, the count is already high before the loop runs.",
        "image": "evidence/05/observe.png"
      },
      {
        "id": "trace",
        "title": "03 · Trace",
        "path": "Debug → Step 3",
        "body": "Follow the value one line at a time. Check the starting count before changing the loop. Use Back to revisit the observation or Breathe for a pause.",
        "image": "evidence/05/trace.png"
      },
      {
        "id": "try",
        "title": "04 · Try",
        "path": "Debug → Step 4",
        "body": "Change just the starting count from one to zero in the browser demo. Run the same two tests again. The BOX-3 displays prompts while you control the editor.",
        "image": "evidence/05/try.png"
      },
      {
        "id": "reflect",
        "title": "05 · Reflect",
        "path": "Debug → Step 5",
        "body": "Write down the cause and the case that caught it. Keep the empty list as a regression test. Tap Done to finish.",
        "image": "evidence/05/reflect.png"
      }
    ]
  },
  {
    "name": "Daily life",
    "build": "Debug build",
    "pages": [
      {
        "id": "focus",
        "title": "Focus",
        "path": "Home → Focus",
        "body": "Pick 15, 25, 45 or 60 minutes and press Start. The line below the timer shows today’s minutes and distractions.",
        "image": "evidence/05/focus.png"
      },
      {
        "id": "session",
        "title": "Active session",
        "path": "Focus → Start",
        "body": "Watch the countdown ring. Tap I drifted to count a distraction without restarting. End session stops the timer.",
        "image": "evidence/05/session.png"
      },
      {
        "id": "ring",
        "title": "Focus face",
        "path": "Active session → ×",
        "body": "Keep the countdown around Ghost while you work. The bottom bar shows the remaining time and drift count. Reopen Focus to manage the session.",
        "image": "evidence/05/ring.png"
      },
      {
        "id": "check-in",
        "title": "Check in",
        "path": "Home → Check in",
        "body": "Choose Low, Okay or Good to get a suggested 15, 25 or 45 minute session respectively. Start that timer or choose Breathe.",
        "image": "evidence/05/check-in.png"
      },
      {
        "id": "breathe",
        "title": "Breathe",
        "path": "Check in → Breathe",
        "body": "Follow the expanding and shrinking ghost through the inhale and exhale cues. You can also start a breathing break from Debug or Support.",
        "image": "evidence/05/breathe.png"
      },
      {
        "id": "progress",
        "title": "Progress",
        "path": "Home → Progress",
        "body": "Compare seven days of focus against the dotted goal line. Today is on the right. Below the chart are your streak, weekly minutes and lifetime total.",
        "image": "evidence/05/progress.png"
      },
      {
        "id": "day",
        "title": "My day",
        "path": "Home → My day",
        "body": "Use Auto for routine reminders, More for additional tasks and the plus or minus buttons to change a time. Water repeats every 30 minutes to four hours.",
        "image": "evidence/05/day.png"
      },
      {
        "id": "reminder",
        "title": "Reminders",
        "path": "When a task is due",
        "body": "Tap Done to mark a task complete or Later to be asked again in ten minutes. For water, Done adds a glass and starts the next interval.",
        "image": "evidence/05/reminder.png"
      },
      {
        "id": "support",
        "title": "Support",
        "path": "Home → Support",
        "body": "Choose a feeling or situation to hear a recorded response. The bottom row opens Breathe, Focus or the Need help contact card.",
        "image": "evidence/05/support.png"
      },
      {
        "id": "companion",
        "title": "Companion settings",
        "path": "Home → Sliders",
        "body": "Choose check-in frequency, water and stretch prompts, Free talk or Phrases only and a daily focus target of 25, 50, 100 or 150 minutes.",
        "image": "evidence/05/companion.png"
      },
      {
        "id": "device",
        "title": "Device settings",
        "path": "Settings → Device",
        "body": "Set sound style, volume and screen brightness. Raise the volume from zero to hear Ghost. Choose Night, Sage or Dusk for the menu colours.",
        "image": "evidence/05/device.png"
      },
      {
        "id": "sleep",
        "title": "Sleep",
        "path": "Quiet hours",
        "body": "The sleeping face leaves the clock visible. Use the menu to return to Home and check your schedule.",
        "image": "evidence/05/sleep.png"
      }
    ]
  },
  {
    "name": "New modes",
    "build": "Module 21 · 3c7f956",
    "pages": [
      {
        "id": "extended",
        "title": "Extended Home",
        "path": "Face → Menu",
        "body": "Module 21 adds a third row. Arcade opens the full menu. Fly, SOS and Clock skip directly to those pages. On a box set up for the rover, Rover takes the place of Clock. The five Debug prompts and Sensors are in the separate Debug build.",
        "image": "evidence/06/extended.png"
      },
      {
        "id": "modes",
        "title": "Chat modes",
        "path": "Home → Chat",
        "body": "Choose Calm for regular replies, Play for jokes or Flirt for playful compliments. Flirt is a chat mode. Red opens its own Red Chip settings. Select Calm to switch back.",
        "image": "evidence/05/modes.png"
      },
      {
        "id": "red",
        "title": "Red Chip",
        "path": "Chat → Red",
        "body": "Choose Soft for gentle teasing or Savage for a sharper reply. Hell and All include strong language. Tap Start Red Chip to begin or Copy me for a higher-pitched replay.",
        "image": "evidence/05/red.png"
      }
    ]
  },
  {
    "name": "SOS and Rover",
    "build": "Module 21 · 3c7f956",
    "pages": [
      {
        "id": "support-21",
        "title": "Support in module 21",
        "path": "Home → Support",
        "body": "Choose a feeling or situation to hear a recorded response. The bottom row opens Breathe, Focus or SOS.",
        "image": "evidence/06/support.png"
      },
      {
        "id": "sos",
        "title": "SOS",
        "path": "Home → SOS",
        "body": "Press the red button to raise an alert in CircuitDigest Cloud. Nobody is told until the owner adds an automation there, by WhatsApp, SMS or email. It needs Wi-Fi and does not replace a phone call in an emergency.",
        "image": "evidence/06/sos.png"
      },
      {
        "id": "sos-sent",
        "title": "SOS sent",
        "path": "SOS → After a press",
        "body": "SENT appears only after the cloud confirms the alert. It does not mean that somebody has read it. Without a connection the box keeps trying for ten minutes and says so. I am safe now clears the alert.",
        "image": "evidence/06/sos-sent.png"
      },
      {
        "id": "rover-face",
        "title": "Rover on the face",
        "path": "While the rover drives",
        "body": "An arrow shows the direction and the line beside it the speed, whoever is driving. Touch the face to stop the rover.",
        "image": "evidence/06/rover-face.png"
      },
      {
        "id": "rover",
        "title": "Rover",
        "path": "Home → Rover",
        "body": "A large STOP, the battery, the quality of the position, Go home and Photo. Say “rover forward”, “rover left” or “rover stop” from the face. The box does not listen on this page. The values shown are examples.",
        "image": "evidence/06/rover.png"
      }
    ]
  },
  {
    "name": "Arcade",
    "build": "Module 21 · 3c7f956",
    "pages": [
      {
        "id": "arcade",
        "title": "Arcade menu",
        "path": "Home → Arcade",
        "body": "Choose a tile or swipe between pages. Tap the top bar to reopen the grid, Home to return to the companion menu or × to exit. Listening pauses while Arcade is open.",
        "image": "evidence/05/arcade.png"
      },
      {
        "id": "drive",
        "title": "Drive",
        "path": "Arcade → Drive",
        "body": "Watch simulated left and right drive power, speed and turning as game commands arrive. The trail estimates the path. No physical motors are driven.",
        "image": "evidence/05/drive.png"
      },
      {
        "id": "talk",
        "title": "Talk",
        "path": "Arcade → Talk",
        "body": "Tap the face to hear Ghost or see a short joke. This is the Arcade character screen. Exit Arcade to use the listening controls in Chat.",
        "image": "evidence/05/talk.png"
      },
      {
        "id": "battle",
        "title": "Battle",
        "path": "Arcade → Battle",
        "body": "Track game score, level, armour, targets cleared and shot accuracy. Watch for hit feedback as the connected game updates.",
        "image": "evidence/05/battle.png"
      },
      {
        "id": "sounds",
        "title": "Sounds",
        "path": "Arcade → Sounds",
        "body": "Tap any of ten sound pads, from Horn and Siren to Won and Lost. Set the speaker level in Arcade settings if the box is quiet.",
        "image": "evidence/05/sounds.png"
      },
      {
        "id": "map",
        "title": "Map",
        "path": "Arcade → Map",
        "body": "Compare estimated distance driven with displacement from the start. Follow the trail and tap Clear to reset the route. This is a simulation.",
        "image": "evidence/05/map.png"
      },
      {
        "id": "motion",
        "title": "Motion",
        "path": "Arcade → Motion",
        "body": "Tilt the box to move the level indicator. The readouts show tilt angle, hardest bump and turning speed.",
        "image": "evidence/05/motion.png"
      },
      {
        "id": "clock",
        "title": "Clock",
        "path": "Home → Clock",
        "body": "Read the time and date. Press Start to time a run, Stop to pause it and Reset to clear the stopwatch.",
        "image": "evidence/05/clock.png"
      },
      {
        "id": "network",
        "title": "Network",
        "path": "Arcade → Network",
        "body": "Compare signal strength with the incoming command rate. A connected network can still show no commands when the game is idle. The preview uses sample values.",
        "image": "evidence/05/network.png"
      },
      {
        "id": "system",
        "title": "System",
        "path": "Arcade → System",
        "body": "Check uptime, restart reason, frame rate and available memory. Look at the last warnings when a game slows down or restarts.",
        "image": "evidence/05/system.png"
      },
      {
        "id": "arcade-settings",
        "title": "Arcade settings",
        "path": "Arcade → Settings",
        "body": "Choose the speaker level and display brightness. Toggle greetings and engine sound independently. Reminders and timers can still interrupt Arcade.",
        "image": "evidence/05/arcade-settings.png"
      },
      {
        "id": "fly",
        "title": "Fly",
        "path": "Home → Fly",
        "body": "Connect the companion game, then tilt the BOX-3 to steer. Hold Fire to shoot and double-tap for a barrel roll. The stick and connection indicator show what the game receives.",
        "image": "evidence/05/fly.png"
      }
    ]
  }
];
