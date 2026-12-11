/**
 * GridGuard IoT — telemetry relay server.
 *
 * This is the missing middle piece between the ESP32 and the Next.js app:
 *
 *   ESP32 --(WebSocket, sends {device_id, power_active, status_msg})--> relay
 *                                                   |
 *                                                   |--> translates to
 *                                                   |    {nodeId, status,
 *                                                   |    timestamp} and
 *                                                   |    broadcasts to every
 *                                                   |    connected browser
 *                                                   |
 *                                                   `--> POSTs the same
 *                                                        translated reading
 *                                                        to the Next.js
 *                                                        app's /api/telemetry
 *                                                        for persistence
 *
 * Matches the project's scope exactly: detecting and reporting power ON/OFF
 * events, nothing else.
 *
 * The browser and the ESP32 both just open a plain WebSocket connection to
 * this server — they don't need to know about each other. Run this on any
 * machine reachable by both (your laptop on the same Wi-Fi while testing,
 * a small VPS once you deploy).
 *
 * Usage:
 *   cp .env.example .env   # then edit PORT / NEXT_API_URL if needed
 *   npm install
 *   npm start
 */

require("dotenv").config();
const { WebSocketServer } = require("ws");
const { z } = require("zod");

const PORT = process.env.PORT || 8080;
const NEXT_API_URL = process.env.NEXT_API_URL || "http://localhost:3000";

// Shape the ESP32 firmware actually sends, e.g.:
// { "device_id": "main_power_monitor", "power_active": true, "status_msg": "Grid Power ON" }
const hardwarePayloadSchema = z.object({
  device_id: z.string().min(1),
  power_active: z.boolean(),
  status_msg: z.string().optional(),
});

function toInternalReading(hw) {
  return {
    nodeId: hw.device_id,
    status: hw.power_active ? "ONLINE" : "OUTAGE",
    timestamp: new Date().toISOString(),
  };
}

const wss = new WebSocketServer({ port: PORT });
console.log(`GridGuard relay listening on ws://0.0.0.0:${PORT}`);

function broadcast(data, exceptClient) {
  const payload = JSON.stringify(data);
  for (const client of wss.clients) {
    if (client !== exceptClient && client.readyState === client.OPEN) {
      client.send(payload);
    }
  }
}
 console.log ("New changes made")
async function persist(reading) {
  try {
    const res = await fetch(`${NEXT_API_URL}/api/telemetry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reading),
    });
    if (!res.ok) {
      console.error("Persist failed:", res.status, await res.text());
    }
  } catch (err) {
    console.error("Could not reach Next.js API to persist reading:", err.message);
  }
}

wss.on("connection", (ws, req) => {
  console.log(`Client connected: ${req.socket.remoteAddress}`);

  ws.on("message", (raw) => {
    let parsedJson;
    try {
      parsedJson = JSON.parse(raw.toString());
    } catch {
      return; // ignore non-JSON frames (e.g. a browser accidentally sending something)
    }

    const result = hardwarePayloadSchema.safeParse(parsedJson);
    if (!result.success) {
      console.warn("Rejected malformed reading:", result.error.flatten());
      return;
    }

    const reading = toInternalReading(result.data);
    console.log(
      `${reading.nodeId} -> ${reading.status}${result.data.status_msg ? ` ("${result.data.status_msg}")` : ""}`
    );

    // Fan out to every connected browser dashboard.
    broadcast(reading, ws);
    // Store it so History/Notifications/Reports have real data.
    persist(reading);
  });

  ws.on("close", () => console.log("Client disconnected"));
});
