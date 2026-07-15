import Topbar from "@/components/dashboard/Topbar";
import { prisma } from "@/lib/prisma";
import NotificationsView from "@/components/dashboard/NotificationsView";

export default async function NotificationsPage() {
  const rows = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  const items = rows.map((n) => ({
    id: n.id,
    severity: n.severity as "critical" | "info" | "recovery" | "system",
    title: n.title,
    body: n.body,
    tags: n.tags.split(",").filter(Boolean),
    read: n.read,
    time: n.createdAt.toLocaleString(),
  }));

  return (
    <>
      <Topbar placeholder="Search system alerts..." />
      <div className="p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-on-surface">System Notifications</h1>
          <p className="mt-1 text-on-surface-variant">
            Alerts generated automatically whenever Node GG_01 changes state.
          </p>
        </div>
        <NotificationsView initialItems={items} />
      </div>
    </>
  );
}
