"use client";

import { isClerkEnabled } from "@/lib/auth-config";
import { clerkAppearance } from "@/lib/clerk-appearance";
import dynamic from "next/dynamic";

// Only dynamically load ClerkProvider when Clerk is actually configured.
// This prevents Clerk JS from being loaded/initialized when keys are missing.
const ClerkProviderLazy = dynamic(
  () =>
    import("@clerk/nextjs").then((mod) => {
      // Return a wrapper component that passes children through ClerkProvider
      const Wrapper = ({ children }: { children: React.ReactNode }) => (
        <mod.ClerkProvider appearance={clerkAppearance}>{children}</mod.ClerkProvider>
      );
      Wrapper.displayName = "ClerkProviderWrapper";
      return Wrapper;
    }),
  { ssr: true }
);

export function ClerkConditionalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  if (isClerkEnabled()) {
    return <ClerkProviderLazy>{children}</ClerkProviderLazy>;
  }

  // No Clerk — render children directly
  return <>{children}</>;
}
