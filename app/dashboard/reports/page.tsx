import Topbar from "@/components/dashboard/Topbar";
import Card from "@/components/ui/Card";
import { prisma } from "@/lib/prisma";
import { Target, Timer, ShieldCheck, Activity } from "lucide-react";

export default async function ReportsPage() {
  const events = await prisma.outageEvent.findMany({ orderBy: { startedAt: "desc" } });
  const readingCount = await prisma.reading.count();

  const windowStart = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const totalDowntimeSec = events
    .filter((e) => e.status === "OUTAGE" && e.startedAt >= windowStart)
    .reduce(
      (sum, e) => sum + (e.durationSec ?? Math.round((Date.now() - e.startedAt.getTime()) / 1000)),
      0
    );
  const systemAvailability = Math.max(0, 100 - (totalDowntimeSec / (30 * 24 * 60 * 60)) * 100);

  return (
    <>
      <Topbar placeholder="Search reports..." />

      <div className="p-8">
        <div className="mb-2">
          <h1 className="text-3xl font-semibold text-on-surface">Reports</h1>
          <p className="mt-1 text-on-surface-variant">
            Performance metrics from Chapter 3 (§3.5), computed from logged telemetry.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <span className="label-mono text-on-surface-variant">System Availability</span>
              <Activity size={16} className="text-primary-container" />
            </div>
            <p className="text-3xl font-semibold text-on-surface">
              {systemAvailability.toFixed(1)}%
            </p>
            <p className="mt-2 text-xs text-on-surface-variant">
              Time the node stayed operational, last 30 days
            </p>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <span className="label-mono text-on-surface-variant">Accuracy</span>
              <Target size={16} className="text-primary-container" />
            </div>
            <p className="text-3xl font-semibold text-on-surface-variant">Pending</p>
            <p className="mt-2 text-xs text-on-surface-variant">
              Needs a field test comparing detections against manual verification
            </p>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <span className="label-mono text-on-surface-variant">Response Time</span>
              <Timer size={16} className="text-primary-container" />
            </div>
            <p className="text-3xl font-semibold text-on-surface-variant">Pending</p>
            <p className="mt-2 text-xs text-on-surface-variant">
              Needs timestamped sensor-change vs. dashboard-update pairs
            </p>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <span className="label-mono text-on-surface-variant">Reliability</span>
              <ShieldCheck size={16} className="text-primary-container" />
            </div>
            <p className="text-3xl font-semibold text-on-surface-variant">Pending</p>
            <p className="mt-2 text-xs text-on-surface-variant">
              Needs a longer run to check for false detections
            </p>
          </Card>
        </div>

        <Card>
          <h2 className="mb-1 text-lg font-semibold text-on-surface">Data collected so far</h2>
          <p className="text-sm text-on-surface-variant">
            {readingCount} telemetry readings and {events.length} logged ON/OFF events. Once
            the ESP32 module is running for real, Accuracy, Response Time, and Reliability
            can be filled in here as part of the Chapter 4 evaluation.
          </p>
        </Card>
      </div>
    </>
  );
}
