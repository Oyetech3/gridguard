"use client";

import Topbar from "@/components/dashboard/Topbar";
import Card from "@/components/ui/Card";
import StatusChip from "@/components/ui/StatusChip";
import StatusTimeline from "@/components/ui/StatusTimeline";
import { useElectricitySocket } from "@/lib/useElectricitySocket";
import { Wifi, WifiOff, Clock } from "lucide-react";

function timeSince(iso: string): string {
  const seconds = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  return `${hours}h ago`;
}

export default function DashboardPage() {
  const { reading, history, connectionState } = useElectricitySocket();
  const statuses = history.map((h) => h.status);

  return (
    <>
      {/* <Topbar placeholder="Search system assets..." /> */}

      <div className="p-8">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-on-surface">System Overview</h1>
            <p className="mt-1 text-on-surface-variant">
              Live status of Node GG_01 — is the power on, or off, right now.
            </p>
          </div>
          <span className="label-mono flex items-center gap-1.5 text-on-surface-variant">
            {connectionState === "open" && <Wifi size={14} className="text-success" />}
            {connectionState === "simulated" && <Wifi size={14} className="text-secondary" />}
            {(connectionState === "closed" || connectionState === "connecting") && (
              <WifiOff size={14} className="text-error" />
            )}
            {connectionState === "simulated" ? "SIMULATED FEED" : connectionState.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="md:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <span className="label-mono text-on-surface-variant">Current power status</span>
              {reading && <StatusChip status={reading.status} pulse />}
            </div>
            <p className="text-2xl font-semibold text-on-surface">
              {reading?.status === "OUTAGE"
                ? "Electricity is unavailable"
                : reading
                ? "Electricity is available"
                : "Waiting for first reading…"}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-on-surface-variant">
              <Clock size={14} />
              {reading ? `Last update: ${timeSince(reading.timestamp)}` : "—"}
            </p>

            <div className="mt-6">
              <p className="label-mono mb-2 text-on-surface-variant">Recent status</p>
              <StatusTimeline statuses={statuses} />
            </div>
          </Card>

          <Card>
            <p className="label-mono mb-2 text-on-surface-variant">Node</p>
            <p className="text-lg font-semibold text-on-surface">
              {reading?.nodeId ?? "NODE_GG_01"}
            </p>
            <p className="mt-1 text-sm text-on-surface-variant">
              Single-site electricity monitor
            </p>
          </Card>
        </div>

        <Card className="mt-6">
          <h2 className="mb-1 text-lg font-semibold text-on-surface">About this node</h2>
          <p className="text-sm text-on-surface-variant">
            This dashboard receives an ON/OFF status from the ESP32 sensing module over
            WebSocket (see Chapter 3: sensor detects presence/absence of power →
            microcontroller interprets the signal → transmitted over Wi-Fi → server updates
            the dashboard). Until the hardware module is wired up, the status shown here is
            simulated locally so the interface can be built and demoed independently.
          </p>
        </Card>
      </div>
    </>
  );
}
