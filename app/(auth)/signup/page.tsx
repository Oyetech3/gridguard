import Link from "next/link";
import { ShieldCheck, User, Mail, Lock, ShieldCheck as ShieldIcon, KeyRound, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function SignupPage() {
  return (
    <div className="w-full max-w-md">
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-2 flex items-center gap-2 text-xl font-semibold text-primary-container">
          <ShieldCheck size={22} /> GridGuard IoT
        </div>
        <p className="text-on-surface-variant">Securely monitor your high-stakes infrastructure.</p>
      </div>

      <div className="rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-on-surface">Create an account</h2>
        <p className="mb-6 text-sm text-on-surface-variant">Access the unified system dashboard.</p>

        <form className="space-y-5">
          <div>
            <label htmlFor="name" className="label-mono mb-1.5 block text-on-surface-variant">
              Full Name
            </label>
            <div className="relative">
              <User size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="John Doe"
                className="h-11 w-full rounded-md border border-outline-variant/50 bg-surface-container-low pl-10 pr-3 text-sm focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="label-mono mb-1.5 block text-on-surface-variant">
              Email Address
            </label>
            <div className="relative">
              <Mail size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="operator@gridguard.io"
                className="h-11 w-full rounded-md border border-outline-variant/50 bg-surface-container-low pl-10 pr-3 text-sm focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="label-mono mb-1.5 block text-on-surface-variant">
              Password
            </label>
            <div className="relative">
              <Lock size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                className="h-11 w-full rounded-md border border-outline-variant/50 bg-surface-container-low pl-10 pr-3 text-sm focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="confirm-password" className="label-mono mb-1.5 block text-on-surface-variant">
              Confirm Password
            </label>
            <div className="relative">
              <ShieldIcon size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                className="h-11 w-full rounded-md border border-outline-variant/50 bg-surface-container-low pl-10 pr-3 text-sm focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30"
              />
            </div>
          </div>

          <label className="flex items-start gap-2 text-sm text-on-surface-variant">
            <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-outline-variant" />
            <span>
              I agree to the{" "}
              <Link href="#" className="text-primary-container hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className="text-primary-container hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            Create Account <ArrowRight size={16} />
          </Button>
        </form>

        <div className="my-6 border-t border-outline-variant/30" />

        <p className="text-center text-sm text-on-surface-variant">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary-container hover:underline">
            Sign In
          </Link>
        </p>

        <p className="label-mono my-4 text-center text-on-surface-variant">Or register with</p>

        <div className="grid grid-cols-2 gap-3">
          <button className="flex h-11 items-center justify-center gap-2 rounded-md border border-outline-variant/50 text-sm font-medium text-on-surface hover:bg-surface-container-low">
            <KeyRound size={16} /> Enterprise SSO
          </button>
          <button className="flex h-11 items-center justify-center gap-2 rounded-md border border-outline-variant/50 text-sm font-medium text-on-surface hover:bg-surface-container-low">
            <KeyRound size={16} /> Hardware Key
          </button>
        </div>
      </div>
    </div>
  );
}
