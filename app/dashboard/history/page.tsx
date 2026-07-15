import Topbar from "@/components/dashboard/Topbar";
import Card from "@/components/ui/Card";
import StatusChip, { PowerStatus } from "@/components/ui/StatusChip";
import { prisma } from "@/lib/prisma";
import { Eye } from "lucide-react";

function formatDuration(seconds: number | null, endedAt: Date | null, startedAt: Date): string {
  if (seconds === null && !endedAt) {
    const liveSeconds = Math.round((Date.now() - startedAt.getTime()) / 1000);
    return `Ongoing — ${formatDuration(liveSeconds, new Date(), startedAt)}`;
  }
  const s = seconds ?? 0;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${sec}s`;
  return `${sec}s`;
}

export default async function HistoryPage() {
  const events = await prisma.outageEvent.findMany({
    orderBy: { startedAt: "desc" },
    take: 25,
  });

  const closedOutages = events.filter((e) => e.status === "OUTAGE" && e.durationSec !== null);
  const avgOutageSec =
    closedOutages.length > 0
      ? Math.round(closedOutages.reduce((sum, e) => sum + (e.durationSec ?? 0), 0) / closedOutages.length)
      : 0;

  const windowStart = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const totalDowntimeSec = events
    .filter((e) => e.status === "OUTAGE" && e.startedAt >= windowStart)
    .reduce(
      (sum, e) => sum + (e.durationSec ?? Math.round((Date.now() - e.startedAt.getTime()) / 1000)),
      0
    );
  const uptimePct = Math.max(0, 100 - (totalDowntimeSec / (30 * 24 * 60 * 60)) * 100);

  return (
    <>
      <Topbar placeholder="Search event logs..." />

      <div className="p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-on-surface">Electricity History</h1>
          <p className="mt-1 text-on-surface-variant">
            Every ON/OFF event recorded for Node GG_01, most recent first.
          </p>
        </div>

        <Card className="p-0">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-outline-variant/30 text-on-surface-variant">
                <th className="px-4 py-3 font-medium">Started</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Duration</th>
                <th className="px-4 py-3 text-right font-medium">Details</th>
              </tr>
            </thead>
            <tbody>
              {events.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-on-surface-variant">
                    No events yet — this fills in as soon as the sensor starts reporting.
                  </td>
                </tr>
              )}
              {events.map((event) => (
                <tr key={event.id} className="border-b border-outline-variant/20 last:border-0">
                  <td className="px-4 py-3 text-on-surface">
                    {event.startedAt.toLocaleDateString()}{" "}
                    <span className="tabular-nums text-on-surface-variant">
                      {event.startedAt.toLocaleTimeString()}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusChip status={event.status as PowerStatus} />
                  </td>
                  <td className="px-4 py-3 text-on-surface-variant">
                    {formatDuration(event.durationSec, event.endedAt, event.startedAt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      aria-label="View details"
                      className="rounded p-1 text-on-surface-variant hover:bg-surface-container-low"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <p className="label-mono text-on-surface-variant">Uptime (30d)</p>
            <p className="mt-2 text-3xl font-semibold text-primary-container">
              {uptimePct.toFixed(2)}%
            </p>
          </Card>
          <Card>
            <p className="label-mono text-on-surface-variant">Avg. outage duration</p>
            <p className="mt-2 text-3xl font-semibold text-on-surface">
              {avgOutageSec > 0 ? formatDuration(avgOutageSec, new Date(), new Date()) : "—"}
            </p>
          </Card>
          <Card className="bg-primary-container text-on-primary">
            <p className="label-mono text-on-primary-container">Total outages (30d)</p>
            <p className="mt-2 text-3xl font-semibold">
              {events.filter((e) => e.status === "OUTAGE" && e.startedAt >= windowStart).length}
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
