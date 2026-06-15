// Client-safe helper to check if Clerk is configured.
// This file has NO server-only imports and is safe to use in "use client" components.

/**
 * Returns true only if a real (non-placeholder) Clerk publishable key is set.
 */
export function isClerkEnabled(): boolean {
  const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (!key) return false;
  if (key.includes("placeholder")) return false;
  if (key.includes("example")) return false;
  // Real Clerk keys look like pk_test_xxxx or pk_live_xxxx with a proper base64 suffix
  return key.startsWith("pk_test_") || key.startsWith("pk_live_");
}
