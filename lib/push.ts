import webpush from "web-push";
import { prisma } from "./prisma";

const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
const privateKey = process.env.VAPID_PRIVATE_KEY;

let configured = false;
function ensureConfigured() {
  if (configured) return;
  if (!publicKey || !privateKey) {
    console.warn(
      "VAPID keys not set — push notifications are disabled. See README for `npx web-push generate-vapid-keys`."
    );
    return;
  }
  webpush.setVapidDetails("mailto:admin@example.com", publicKey, privateKey);
  configured = true;
}

/**
 * Sends a push notification to every browser that's subscribed (i.e.
 * everyone who tapped "Enable Power Alerts" in Settings). Drops
 * subscriptions the browser has since revoked (410/404 responses).
 */
export async function sendPushToAll(title: string, body: string) {
  ensureConfigured();
  if (!configured) return;

  const subscriptions = await prisma.pushSubscription.findMany();
  if (subscriptions.length === 0) return;

  const payload = JSON.stringify({ title, body });

  await Promise.all(
    subscriptions.map(async (sub) => {
      try {
        await webpush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: { p256dh: sub.p256dh, auth: sub.auth },
          },
          payload
        );
      } catch (err) {
        const statusCode = (err as { statusCode?: number }).statusCode;
        if (statusCode === 404 || statusCode === 410) {
          // Subscription is dead (user uninstalled / cleared permissions) — clean it up.
          await prisma.pushSubscription.delete({ where: { id: sub.id } }).catch(() => {});
        } else {
          console.error("Push failed for one subscriber:", err);
        }
      }
    })
  );
}
