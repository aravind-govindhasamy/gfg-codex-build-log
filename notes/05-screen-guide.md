# 05 · Which screen is on my box?

A long press on Ghost opens a different Home menu depending on the firmware. The contest build has a shortcut to the five Debug prompts and a Sensors page under Room. Module 21 at `0fa3944` adds a third row for Arcade and new conversation modes.

Open [the local tour](../index.html#screens) in a browser. Start with [Home](../evidence/05/home.png), compare [Extended Home](../evidence/05/extended.png), then select [Arcade](../evidence/05/arcade.png). Use the left and right arrows to step through the guide. The address bar updates so a link can take another person straight to that screen on a hosted copy.

![Browser tour showing how to reach the Home menu](../evidence/05/tour.png)

## What changed with Codex

We compared the two menus and grouped 41 PC renders by task. The controls, paths and examples in [screens.js](../screens.js) feed both the tour and the README tables. The guide labels the two builds separately so someone following the Debug walkthrough knows which menu to look for. A static package and a single offline file share the same content.

[Browser exercise](../evidence/05/demo.png) · [Phone layout](../evidence/05/mobile.png) · [Debug step 1](../evidence/05/expect.png) · [Sensors without readings](../evidence/05/sensors.png)

The previews come from desktop display fixtures with synthetic data. The network panel uses sample labels. The tour sends no device commands and collects no readings. Browser checks cover local loading, navigation and screen dimensions. A physical run of the integrated firmware is still pending.
