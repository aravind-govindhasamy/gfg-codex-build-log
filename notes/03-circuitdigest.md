# 03 · Did the ghost actually change?

A remote slider can move instantly while the box stays at its old brightness. This experiment keeps the last reading visible until a new sample arrives.

![The dashboard requests 80 percent brightness while the last device reading stays at 60 percent](../evidence/03/circuitdigest.gif)

[Desktop](../evidence/03/circuitdigest.png) · [Phone](../evidence/03/circuitdigest-mobile.png)

## What the recording shows

1. The owner checks the connection. The panel shows a simulated device in calm mode with a Wi-Fi signal of −54 dBm and 92 minutes of uptime.
2. The owner requests 80% brightness. The cloud reports dispatch while the last reading remains at 60%. The next sample is how the owner can check the result.
3. The usage panel shows eight AI decisions remaining in a sample monthly allowance. The warning appears at 10% remaining. All counts and account information in this preview are fictional.

## What changed

The optional MQTT client publishes signal strength, uptime, brightness and personality together every 30 minutes. A separate heartbeat tracks connectivity. Only the mode and brightness controls are supported. Voice recordings and personal notes stay off MQTT.

The owner panel requests cloud data on demand. Before a control goes out, the API checks ownership, the target device, its connection and the output direction. The ghost can still run offline.

## Checks

The host firmware tests, frontend build and browser checks passed. The backend suite passed 55 tests and skipped 32 that require Supabase. The browser used simulated account, device and cloud responses. The clip contains 29 frames over 7.25 seconds. No live commands or alerts were sent.

The next experiment needs a physical ESP32-S3-BOX-3. Change brightness, compare the screen with the next reading, disconnect Wi-Fi, then check that the local ghost still responds.
