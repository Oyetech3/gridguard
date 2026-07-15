"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { AlertTriangle, Info, CheckCircle2, RotateCw } from "lucide-react";

export type NotificationSeverity = "critical" | "info" | "recovery" | "system";

export interface NotificationViewItem {
  id: string;
  severity: NotificationSeverity;
  title: string;
  body: string;
  tags: string[];
  read: boolean;
  time: string;
}

const icon: Record<NotificationSeverity, React.ReactNode> = {
  critical: <AlertTriangle size={18} className="text-error" />,
  info: <Info size={18} className="text-primary-container" />,
  recovery: <CheckCircle2 size={18} className="text-success" />,
  system: <RotateCw size={18} className="text-secondary" />,
};

const iconBg: Record<NotificationSeverity, string> = {
  critical: "bg-error-container",
  info: "bg-secondary-container",
  recovery: "bg-success-container",
  system: "bg-surface-container-high",
};

export default function NotificationsView({
  initialItems,
}: {
  initialItems: NotificationViewItem[];
}) {
  const [items, setItems] = useState(initialItems);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const criticalCount = items.filter((n) => n.severity === "critical").length;
  const infoCount = items.filter((n) => n.severity === "info" || n.severity === "system").length;
  const recoveryCount = items.filter((n) => n.severity === "recovery").length;

  async function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    await fetch("/api/notifications/read-all", { method: "POST" });
    startTransition(() => router.refresh());
  }

  return (
    <>
      <div className="mb-6 flex justify-end">
        <Button variant="secondary" size="md" onClick={markAllRead} disabled={isPending}>
          Mark all as read
        </Button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="flex items-center gap-3">
          <span className="rounded-full bg-error-container p-2 text-on-error-container">
            <AlertTriangle size={18} />
          </span>
          <div>
            <p className="label-mono text-on-surface-variant">Critical alerts</p>
            <p className="text-2xl font-semibold text-on-surface">
              {String(criticalCount).padStart(2, "0")}
            </p>
          </div>
        </Card>
        <Card className="flex items-center gap-3">
          <span className="rounded-full bg-secondary-container p-2 text-on-secondary-container">
            <Info size={18} />
          </span>
          <div>
            <p className="label-mono text-on-surface-variant">Info logs</p>
            <p className="text-2xl font-semibold text-on-surface">{infoCount}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-3">
          <span className="rounded-full bg-success-container p-2 text-on-success-container">
            <CheckCircle2 size={18} />
          </span>
          <div>
            <p className="label-mono text-on-surface-variant">Grid events</p>
            <p className="text-2xl font-semibold text-on-surface">
              {String(recoveryCount).padStart(2, "0")}
            </p>
          </div>
        </Card>
      </div>

      <Card className="divide-y divide-outline-variant/20 p-0">
        {items.length === 0 && (
          <p className="p-6 text-center text-on-surface-variant">
            No notifications yet — alerts appear here the moment the sensor changes state.
          </p>
        )}
        {items.map((n) => (
          <div key={n.id} className={`flex gap-4 p-5 ${n.read ? "opacity-60" : ""}`}>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${iconBg[n.severity]}`}>
              {icon[n.severity]}
            </span>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-semibold text-on-surface">{n.title}</h3>
                <span className="label-mono shrink-0 text-on-surface-variant">{n.time}</span>
              </div>
              <p className="mt-1 text-sm text-on-surface-variant">{n.body}</p>
              <div className="mt-3 flex gap-2">
                {n.tags.map((tag) => (
                  <span
                    key={tag}
                    className="label-mono rounded-full bg-surface-container-high px-2.5 py-1 text-on-surface-variant"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </Card>
    </>
  );
}
