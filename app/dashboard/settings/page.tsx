"use client";

import { useEffect, useState } from "react";
import Topbar from "@/components/dashboard/Topbar";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Toggle from "@/components/ui/Toggle";
import { ShieldCheck, KeyRound, Moon } from "lucide-react";
import {
  subscribeToPush,
  unsubscribeFromPush,
  getPushSubscriptionState,
} from "@/lib/push-client";

const themeOptions = [
  { id: "default", label: "Default", swatch: "bg-primary-container" },
  { id: "deep-earth", label: "Deep Earth", swatch: "bg-tertiary-container" },
  { id: "eco-grid", label: "Eco Grid", swatch: "bg-success" },
] as const;

const devices = [
  { name: "Main Ops Console", ip: "192.168.1.42", status: "Online" },
  { name: "Field Tablet - Mobile 09", ip: "10.0.4.118", status: "Idle" },
  { name: "Station Backup Unit", ip: "172.16.0.5", status: "Online" },
];

type PushStatus = "loading" | "subscribed" | "unsubscribed" | "denied" | "unsupported";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [theme, setTheme] = useState<(typeof themeOptions)[number]["id"]>("default");
  const [notifPrefs, setNotifPrefs] = useState({
    criticalOutages: true,
  });
  const [pushStatus, setPushStatus] = useState<PushStatus>("loading");

  useEffect(() => {
    getPushSubscriptionState().then((subscribed) =>
      setPushStatus(subscribed ? "subscribed" : "unsubscribed")
    );
  }, []);

  async function handlePushToggle(next: boolean) {
    if (next) {
      const result = await subscribeToPush();
      setPushStatus(result === "subscribed" ? "subscribed" : result);
    } else {
      await unsubscribeFromPush();
      setPushStatus("unsubscribed");
    }
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <>
      <Topbar placeholder="Search system settings..." />

      <div className="p-8">
        <h1 className="text-3xl font-semibold text-on-surface">System Settings</h1>
        <p className="mt-1 text-on-surface-variant">
          Manage your account preferences and security protocols.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* <Card className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-on-surface">Profile Information</h2>
              <Button variant="primary" size="sm">
                Save Changes
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="label-mono mb-1 block text-on-surface-variant">Full Name</label>
                <input
                  defaultValue="Operator 07"
                  className="h-11 w-full rounded-md border border-outline-variant/50 bg-surface-container-low px-3 text-sm focus:border-primary-container focus:outline-none"
                />
              </div>
              <div>
                <label className="label-mono mb-1 block text-on-surface-variant">Operator ID</label>
                <input
                  disabled
                  defaultValue="GG-0007-IOT"
                  className="h-11 w-full rounded-md border border-outline-variant/50 bg-surface-container px-3 text-sm text-on-surface-variant"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label-mono mb-1 block text-on-surface-variant">Email Address</label>
                <input
                  defaultValue="operator07@gridguard.io"
                  className="h-11 w-full rounded-md border border-outline-variant/50 bg-surface-container-low px-3 text-sm focus:border-primary-container focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label-mono mb-1 block text-on-surface-variant">
                  Bio / Station Location
                </label>
                <textarea
                  rows={2}
                  defaultValue="Single-node monitoring station — final year project deployment."
                  className="w-full rounded-md border border-outline-variant/50 bg-surface-container-low px-3 py-2 text-sm focus:border-primary-container focus:outline-none"
                />
              </div>
            </div>
          </Card> */}

          {/* <Card>
            <h2 className="mb-1 flex items-center gap-2 text-lg font-semibold text-on-surface">
              <ShieldCheck size={18} className="text-primary-container" /> Security
            </h2>
            <p className="mb-4 text-sm text-on-surface-variant">
              Keep your account secure with a strong password and two-factor authentication.
            </p>
            <button className="mb-3 flex w-full items-center justify-between rounded-md border border-outline-variant/50 px-4 py-3 text-sm font-medium text-on-surface hover:bg-surface-container-low">
              <span className="flex items-center gap-2">
                <KeyRound size={16} /> Change Password
              </span>
              <span>&rsaquo;</span>
            </button>
            <div className="flex items-center justify-between rounded-md border border-outline-variant/50 px-4 py-3 text-sm font-medium text-on-surface">
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} /> Two-Factor Auth
              </span>
              <span className="label-mono rounded-full border border-success/40 px-2 py-0.5 text-success">
                Active
              </span>
            </div>
          </Card> */}

          <Card>
            <h2 className="mb-1 text-lg font-semibold text-on-surface">Power Alerts</h2>
            <p className="mb-4 text-sm text-on-surface-variant">
              Get a push notification the moment Node GG_01 goes offline or comes back —
              works even if this tab isn't open, once installed as an app.
            </p>
            <div className="flex items-center justify-between rounded-md border border-outline-variant/40 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-on-surface">Enable Power Alerts</p>
                <p className="text-xs text-on-surface-variant">
                  {pushStatus === "subscribed"
                    ? "Enabled on this device"
                    : pushStatus === "denied"
                    ? "Blocked — check your browser's site permissions"
                    : pushStatus === "unsupported"
                    ? "Not supported in this browser"
                    : "Off"}
                </p>
              </div>
              <Toggle
                checked={pushStatus === "subscribed"}
                onChange={handlePushToggle}
                label="Enable push notifications"
              />
            </div>
          </Card>

          <Card>
            <h2 className="mb-4 text-lg font-semibold text-on-surface">Notifications</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-on-surface">Critical Outages</p>
                <p className="text-xs text-on-surface-variant">
                  Show critical alerts in the Notifications page.
                </p>
              </div>
              <Toggle
                checked={notifPrefs.criticalOutages}
                onChange={(v) => setNotifPrefs((p) => ({ ...p, criticalOutages: v }))}
              />
            </div>
          </Card>

          <Card>
            <h2 className="mb-4 text-lg font-semibold text-on-surface">Appearance</h2>
            <p className="label-mono mb-2 text-on-surface-variant">Color Theme</p>
            <div className="mb-4 grid grid-cols-3 gap-2">
              {themeOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setTheme(opt.id)}
                  className={`rounded-md border p-2 text-center text-xs font-medium ${
                    theme === opt.id
                      ? "border-primary-container"
                      : "border-outline-variant/40 hover:bg-surface-container-low"
                  }`}
                >
                  <span className={`mb-2 block h-6 rounded ${opt.swatch}`} />
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-md border border-outline-variant/40 px-4 py-3">
              <span className="flex items-center gap-2 text-sm font-medium text-on-surface">
                <Moon size={16} /> Dark Mode
              </span>
              <Toggle checked={darkMode} onChange={setDarkMode} label="Toggle dark mode" />
            </div>
          </Card>
        </div>

        {/* <Card className="mt-6 p-0">
          <div className="flex items-center justify-between border-b border-outline-variant/20 px-6 py-4">
            <h2 className="text-lg font-semibold text-on-surface">Authorized Device Access</h2>
            <span className="label-mono rounded-full bg-secondary-container px-3 py-1 text-on-secondary-container">
              {devices.length} active nodes
            </span>
          </div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-on-surface-variant">
                <th className="px-6 py-3 font-medium">Device Name</th>
                <th className="px-6 py-3 font-medium">IP Address</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((d) => (
                <tr key={d.name} className="border-t border-outline-variant/20">
                  <td className="px-6 py-3 text-on-surface">{d.name}</td>
                  <td className="px-6 py-3 tabular-nums text-on-surface-variant">{d.ip}</td>
                  <td className="px-6 py-3">
                    <span className={d.status === "Online" ? "text-success" : "text-on-surface-variant"}>
                      &bull; {d.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button className="text-sm font-medium text-error hover:underline">Revoke</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card> */}

        {/* <Card className="mt-6 border-error/40">
          <h2 className="mb-1 flex items-center gap-2 font-semibold text-error">Danger Zone</h2>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-lg text-sm text-on-surface-variant">
              Deactivating your operator account immediately ends all active monitoring
              sessions and clears telemetry logs assigned to your ID.
            </p>
            <button className="rounded-md border border-error px-4 py-2 text-sm font-medium text-error hover:bg-error-container">
              Deactivate Account
            </button>
          </div>
        </Card> */}
      </div>
    </>
  );
}
