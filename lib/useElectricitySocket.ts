"use client";

import { useEffect, useRef, useState } from "react";
import type { PowerState, TelemetryReading } from "./types";

export type ConnectionState = "connecting" | "open" | "closed" | "simulated";

interface UseElectricitySocketOptions {
  /** Override the socket URL. Defaults to NEXT_PUBLIC_WS_URL. */
  url?: string;
  /** How many past readings to keep for the recent-status timeline. */
  historySize?: number;
}

interface UseElectricitySocketResult {
  reading: TelemetryReading | null;
  history: TelemetryReading[];
  connectionState: ConnectionState;
}

const RECONNECT_DELAY_MS = 3000;

function simulateReading(prev: TelemetryReading | null): TelemetryReading {
  const wasOutage = prev?.status === "OUTAGE";
  // small chance of flipping state so the demo feels alive without being noisy
  const flip = Math.random() < 0.04;
  const status: PowerState = flip ? (wasOutage ? "ONLINE" : "OUTAGE") : prev?.status ?? "ONLINE";

  return {
    nodeId: "NODE_GG_01",
    status,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Subscribes to real-time electricity telemetry pushed by the ESP32 sensing
 * node over WebSocket (see Chapter 3 flow: sensor -> microcontroller ->
 * Wi-Fi -> server -> dashboard).
 *
 * If NEXT_PUBLIC_WS_URL is not configured (e.g. hardware isn't ready yet),
 * this falls back to a local simulator so the dashboard can be built and
 * demoed independently of the hardware team's progress.
 */
export function useElectricitySocket(
  options: UseElectricitySocketOptions = {}
): UseElectricitySocketResult {
  const { historySize = 30 } = options;
  const url = options.url ?? process.env.NEXT_PUBLIC_WS_URL;

  const [reading, setReading] = useState<TelemetryReading | null>(null);
  const [history, setHistory] = useState<TelemetryReading[]>([]);
  const [connectionState, setConnectionState] = useState<ConnectionState>(
    url ? "connecting" : "simulated"
  );

  const readingRef = useRef<TelemetryReading | null>(null);
  readingRef.current = reading;

  function pushReading(next: TelemetryReading) {
    setReading(next);
    setHistory((prevHistory) => [...prevHistory.slice(-(historySize - 1)), next]);
  }

  useEffect(() => {
    if (!url) {
      // --- Simulated mode: no hardware endpoint configured ---
      const interval = setInterval(() => {
        pushReading(simulateReading(readingRef.current));
      }, 2000);
      pushReading(simulateReading(null));
      return () => clearInterval(interval);
    }

    // --- Live mode: connect to the ESP32 / gateway WebSocket server ---
    let socket: WebSocket | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    function connect() {
      setConnectionState("connecting");
      socket = new WebSocket(url as string);

      socket.onopen = () => {
        if (!cancelled) setConnectionState("open");
      };

      socket.onmessage = (event) => {
        try {
          const data: TelemetryReading = JSON.parse(event.data);
          pushReading(data);
        } catch {
          // ignore malformed frames from the device
        }
      };

      socket.onclose = () => {
        if (cancelled) return;
        setConnectionState("closed");
        reconnectTimer = setTimeout(connect, RECONNECT_DELAY_MS);
      };

      socket.onerror = () => {
        socket?.close();
      };
    }

    connect();

    return () => {
      cancelled = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      socket?.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  return { reading, history, connectionState };
}
