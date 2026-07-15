export type PowerState = "ONLINE" | "OUTAGE";

/** Shape of the JSON payload the ESP32 firmware pushes over WebSocket.
 *  Matches the project's Chapter 1.5 scope exactly: detecting and reporting
 *  power ON/OFF events — nothing else.
 */
export interface TelemetryReading {
  nodeId: string;
  status: PowerState;
  timestamp: string; // ISO 8601
}

export interface HistoryEvent {
  id: string;
  date: string;
  time: string;
  status: PowerState;
  durationLabel: string;
}
