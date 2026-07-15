import Link from "next/link";
import { LayoutGrid, Plug, Zap, WifiOff, ArrowLeft, RefreshCw } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-6 text-center">
      <span className="absolute left-6 top-6 flex items-center gap-2 text-lg font-semibold text-primary-container">
        <LayoutGrid size={20} /> GridGuard IoT
      </span>

      <div className="relative mb-8 flex h-56 w-56 items-center justify-center">
        <span className="pointer-events-none absolute text-8xl font-bold text-outline-variant/40">
          404
        </span>
        <div className="relative z-10 flex h-44 w-44 flex-col items-center justify-center gap-2 rounded-full bg-surface-container-low">
          <div className="flex items-center gap-2">
            <Zap size={28} className="text-primary-container" />
            <span className="text-outline-variant">/</span>
            <Plug size={28} className="text-error" />
          </div>
          <span className="label-mono flex items-center gap-1 rounded-full bg-error-container px-2 py-1 text-on-error-container">
            <WifiOff size={12} /> Signal Lost
          </span>
        </div>
      </div>

      <h1 className="text-2xl font-semibold text-on-surface">System node not found</h1>
      <p className="mt-2 max-w-md text-on-surface-variant">
        We&apos;ve scanned the grid, but this coordinate is offline or doesn&apos;t exist in
        the current monitoring cluster.
      </p>

      <div className="mt-8 flex gap-3">
        <Link href="/">
          <Button variant="primary" size="lg">
            <ArrowLeft size={16} /> Return Home
          </Button>
        </Link>
        <Button variant="outlined" size="lg">
          <RefreshCw size={16} /> Reconnect Grid
        </Button>
      </div>
    </div>
  );
}
