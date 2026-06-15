"use client";

import Link from "next/link";
import { useAuth, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Sparkles, Zap } from "lucide-react";

// ── Desktop Auth Buttons ──────────────────────────────────────────────────────
export function ClerkDesktopAuth() {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-medium hover:opacity-90 transition-opacity shadow-lg hover:shadow-violet-500/25"
        >
          <Zap className="h-4 w-4" />
          Dashboard
        </Link>
        <UserButton afterSignOutUrl="/" />
      </div>
    );
  }

  return (
    <>
      <SignInButton mode="modal">
        <button suppressHydrationWarning className="text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-lg hover:bg-white/5">
          Sign In
        </button>
      </SignInButton>
      <SignUpButton mode="modal">
        <button suppressHydrationWarning className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5">
          <Sparkles className="h-4 w-4" />
          Get Started Free
        </button>
      </SignUpButton>
    </>
  );
}

// ── Mobile Auth Buttons ───────────────────────────────────────────────────────
export function ClerkMobileAuth({ onClose }: { onClose: () => void }) {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    return (
      <Link
        href="/dashboard"
        className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold"
        onClick={onClose}
      >
        <Zap className="h-4 w-4" />
        Go to Dashboard
      </Link>
    );
  }

  return (
    <>
      <SignInButton mode="modal">
        <button suppressHydrationWarning className="text-sm text-muted-foreground hover:text-foreground py-3 transition-colors text-center">
          Sign In
        </button>
      </SignInButton>
      <SignUpButton mode="modal">
        <button suppressHydrationWarning className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold">
          <Sparkles className="h-4 w-4" />
          Get Started Free
        </button>
      </SignUpButton>
    </>
  );
}
