# Prompt for the agent with access to the JediSense backend

You have access to the JediSense backend (sandbox-api.jedisense.tech), its database and its MQTT broker. Our demo app,
Lane Twin, needs live temperature readings from a real JediSense device. Connect it through one read-only endpoint.

STEP 1. Find a real device. Change nothing yet.
- List every sensor with its device ID, location, last reading time and number of readings in the last 24 hours.
- For each sensor, say where its rows come from: MQTT messages from a physical device, or a script, seed file, import or
  simulator. Show the evidence: the broker log, the ingest code path, or the script's file name.
- Check sensor 1 ("Temperature Room1", TEMP-001) in particular. It has 14,401 readings from 2026-11-15 07:24 UTC to
  2026-12-15 07:24 UTC, every one exactly 180 seconds apart. Tell me what wrote those rows.
- If no physical device is publishing now, STOP and report that. Tell me what is needed to bring one online (power, Wi-Fi,
  MQTT topic, device registration). Do not continue to step 2.

STEP 2. Add one read-only endpoint for the chosen device.
GET /public/lane-twin/readings, over HTTPS, with the header "Authorization: Bearer <token>". Return the last 24 hours,
oldest first, at most 5,000 rows:
{
  "device_id": "the real device ID",
  "location": "where the device is now, in plain words",
  "source_type": "physical_device",
  "readings": [
    { "measured_at": "ISO 8601 UTC, or null if the device sends no time",
      "received_at": "ISO 8601 UTC, when our server received the message",
      "temperature_c": 4.8,
      "humidity_pct": 71.2 }
  ]
}
The numbers above only show the format. Use "source_type": "simulated" if the rows come from any script or simulator.

RULES
- Send readings exactly as stored. Do not create, copy forward, smooth, resample, re-date or fill any reading. Leave gaps
  as gaps; they are useful to us.
- Do not edit or delete existing rows, and do not change the firmware or the existing endpoints.
- Use a new token that can only read this endpoint. Put it in the server's secret store. Do not print it in chat, logs or
  code. Tell me where it is stored so I can copy it myself.
- Show me the code change and get my approval before you deploy it.

STEP 3. Prove it works, then report:
- the endpoint URL (without the token)
- the device ID, its location and what it is measuring (room air, a fridge, or a probe in the cargo)
- the newest three rows, requested twice about five minutes apart, so I can see new readings arriving
- the matching broker or ingest log lines for those rows
- anything you could not confirm
