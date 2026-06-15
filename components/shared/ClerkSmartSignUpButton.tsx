"use client";

import { useAuth, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import React from "react";

export function ClerkSmartSignUpButton({
  children,
  mode = "modal",
}: {
  children: React.ReactNode;
  mode?: "modal" | "redirect";
}) {
  const { isSignedIn, isLoaded } = useAuth();

  // If the user is already signed in, opening the SignUp modal throws a Clerk error
  // because this app is configured for single sessions. So we seamlessly redirect
  // them to the dashboard instead.
  if (isLoaded && isSignedIn) {
    return <Link href="/dashboard">{children}</Link>;
  }

  return <SignUpButton mode={mode}>{children}</SignUpButton>;
}
