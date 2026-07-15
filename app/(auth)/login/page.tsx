import Link from "next/link";
import { LayoutGrid, Mail, Lock, LogIn, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  return (
    <div className="w-full max-w-md">
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-container text-on-primary">
          <LayoutGrid size={26} />
        </div>
        <h1 className="text-xl font-semibold text-on-surface">GridGuard IoT</h1>
        <p className="text-on-surface-variant">System Monitoring Portal</p>
      </div>

      <div className="rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-on-surface">Welcome back</h2>
        <p className="mb-6 text-sm text-on-surface-variant">
          Enter your credentials to access the grid dashboard.
        </p>

        <form className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-on-surface">
              Email Address
            </label>
            <div className="relative">
              <Mail size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                className="h-11 w-full rounded-md border border-outline-variant/50 pl-10 pr-3 text-sm focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium text-on-surface">
                Password
              </label>
              <Link href="#" className="text-sm font-medium text-primary-container hover:underline">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Lock size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                className="h-11 w-full rounded-md border border-outline-variant/50 pl-10 pr-3 text-sm focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-on-surface-variant">
            <input type="checkbox" className="h-4 w-4 rounded border-outline-variant" />
            Remember this device for 30 days
          </label>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            Login to System <LogIn size={16} />
          </Button>
        </form>

        <div className="my-6 border-t border-outline-variant/30" />

        <p className="text-center text-sm text-on-surface-variant">
          New operator?{" "}
          <Link href="/signup" className="font-medium text-primary-container hover:underline">
            Request Access
          </Link>
        </p>
      </div>

      <div className="mt-8 flex flex-col items-center gap-2 text-center">
        <span className="label-mono flex items-center gap-1.5 rounded-full bg-surface-container-high px-4 py-1.5 text-on-surface-variant">
          <span className="h-2 w-2 rounded-full bg-success" /> GLOBAL GRID STATUS: NOMINAL
        </span>
        <span className="flex items-center gap-1.5 text-xs text-on-surface-variant">
          <ShieldCheck size={12} /> AES-256 encrypted connection
        </span>
      </div>
    </div>
  );
}
