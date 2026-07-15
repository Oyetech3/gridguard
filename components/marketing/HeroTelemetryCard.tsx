"use client";

import { useElectricitySocket } from "@/lib/useElectricitySocket";
import StatusTimeline from "@/components/ui/StatusTimeline";
import StatusChip from "@/components/ui/StatusChip";

export default function HeroTelemetryCard() {
  const { reading, history } = useElectricitySocket();
  const statuses = history.map((h) => h.status);

  return (
    <div className="w-full max-w-sm rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-lg">
      <div className="mb-3 flex items-center justify-between">
        <span className="label-mono text-on-surface-variant">
          {reading?.nodeId ?? "NODE_GG_01"}
        </span>
        {reading && <StatusChip status={reading.status} pulse />}
      </div>
      <p className="text-2xl font-semibold text-on-surface">
        {reading?.status === "OUTAGE" ? "Power is off" : "Power is on"}
      </p>
      <p className="mb-4 text-sm text-on-surface-variant">Detected in real time</p>
      <StatusTimeline statuses={statuses} />
    </div>
  );
}
