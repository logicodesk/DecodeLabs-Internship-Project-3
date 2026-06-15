"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { isClerkEnabled } from "@/lib/auth-config";

// Lazily load Clerk's SignUpButton only if Clerk is enabled
const ClerkSmartSignUpButton = isClerkEnabled()
  ? dynamic(() => import("./ClerkSmartSignUpButton").then((m) => m.ClerkSmartSignUpButton))
  : null;

interface Props {
  children: React.ReactNode;
  mode?: "modal" | "redirect";
}

export function ConditionalSignUpButton({ children, mode = "modal" }: Props) {
  if (ClerkSmartSignUpButton) {
    return <ClerkSmartSignUpButton mode={mode}>{children}</ClerkSmartSignUpButton>;
  }

  // Anonymous mode: Just link to the dashboard
  return <Link href="/dashboard">{children}</Link>;
}
