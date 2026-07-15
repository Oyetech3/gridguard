import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { telemetrySchema } from "@/lib/validation";
import { sendPushToAll } from "@/lib/push";

function buildNotification(nodeId: string, from: string | null, to: string) {
  if (to === "OUTAGE") {
    return {
      severity: "critical",
      title: "Power outage detected",
      body: `${nodeId} reported a power outage. Immediate inspection recommended.`,
      tags: `CRITICAL,${nodeId}`,
    };
  }
  if (to === "ONLINE" && from === "OUTAGE") {
    return {
      severity: "recovery",
      title: "Electricity restored",
      body: `${nodeId} is back online and reporting stable power.`,
      tags: `RECOVERY,${nodeId}`,
    };
  }
  return {
    severity: "info",
    title: "Node online",
    body: `${nodeId} started reporting.`,
    tags: `CONNECTIVITY,${nodeId}`,
  };
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = telemetrySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid telemetry payload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { nodeId, status, timestamp } = parsed.data;
  const readingTime = timestamp ? new Date(timestamp) : new Date();

  await prisma.node.upsert({
    where: { nodeId },
    update: {},
    create: { nodeId },
  });

  const reading = await prisma.reading.create({
    data: { nodeId, status, timestamp: readingTime },
  });

  const openEvent = await prisma.outageEvent.findFirst({
    where: { nodeId, endedAt: null },
    orderBy: { startedAt: "desc" },
  });

  if (!openEvent || openEvent.status !== status) {
    if (openEvent) {
      const durationSec = Math.max(
        0,
        Math.round((readingTime.getTime() - openEvent.startedAt.getTime()) / 1000)
      );
      await prisma.outageEvent.update({
        where: { id: openEvent.id },
        data: { endedAt: readingTime, durationSec },
      });
    }

    await prisma.outageEvent.create({
      data: { nodeId, status, startedAt: readingTime },
    });

    const notif = buildNotification(nodeId, openEvent?.status ?? null, status);
    await prisma.notification.create({ data: notif });
    await sendPushToAll(notif.title, notif.body);
  }

  return NextResponse.json({ reading }, { status: 201 });
}
