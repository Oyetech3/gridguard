import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const nodeId = "NODE_GG_01";

  await prisma.node.upsert({
    where: { nodeId },
    update: {},
    create: { nodeId, label: "Primary sensing node" },
  });

  const now = Date.now();
  const hoursAgo = (h: number) => new Date(now - h * 60 * 60 * 1000);

  await prisma.outageEvent.createMany({
    data: [
      {
        nodeId,
        status: "OUTAGE",
        startedAt: hoursAgo(30),
        endedAt: hoursAgo(29.4),
        durationSec: 36 * 60,
      },
      {
        nodeId,
        status: "ONLINE",
        startedAt: hoursAgo(29.4),
        endedAt: hoursAgo(6),
        durationSec: Math.round(23.4 * 3600),
      },
      {
        nodeId,
        status: "OUTAGE",
        startedAt: hoursAgo(6),
        endedAt: hoursAgo(5.7),
        durationSec: 18 * 60,
      },
      {
        nodeId,
        status: "ONLINE",
        startedAt: hoursAgo(5.7),
        endedAt: null,
        durationSec: null,
      },
    ],
  });

  await prisma.notification.createMany({
    data: [
      {
        severity: "critical",
        title: "Power outage detected",
        body: `${nodeId} reported a power outage. Immediate inspection recommended.`,
        tags: `CRITICAL,${nodeId}`,
      },
      {
        severity: "recovery",
        title: "Electricity restored",
        body: `${nodeId} is back online and reporting stable power.`,
        tags: `RECOVERY,${nodeId}`,
      },
      {
        severity: "system",
        title: "Firmware update available",
        body: "A new ESP32 firmware build is ready to flash. Estimated downtime: <15s.",
        tags: `SYSTEM,${nodeId}`,
      },
    ],
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
