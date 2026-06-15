// Server-only auth helper. Do NOT import this from client components.
import { isClerkEnabled } from "./auth-config";

const ANONYMOUS_USER_ID = "anonymous-local-user";

export interface AuthUserProfile {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  imageUrl: string | null;
}

/**
 * Server-side: get the authenticated user ID.
 * Falls back to ANONYMOUS_USER_ID when Clerk is not configured.
 */
export async function getAuthUserId(): Promise<string | null> {
  if (!isClerkEnabled()) {
    return ANONYMOUS_USER_ID;
  }
  try {
    const { auth } = await import("@clerk/nextjs/server");
    const { userId } = await auth();
    return userId;
  } catch {
    return ANONYMOUS_USER_ID;
  }
}

export async function getAuthUserProfile(): Promise<AuthUserProfile | null> {
  if (!isClerkEnabled()) {
    return {
      id: ANONYMOUS_USER_ID,
      email: "anonymous@local.app",
      firstName: "Local",
      lastName: "User",
      imageUrl: null,
    };
  }

  try {
    const { currentUser } = await import("@clerk/nextjs/server");
    const user = await currentUser();
    if (!user) return null;

    const primaryEmail =
      user.emailAddresses.find((email) => email.id === user.primaryEmailAddressId)
        ?.emailAddress ?? user.emailAddresses[0]?.emailAddress;

    return {
      id: user.id,
      email: primaryEmail ?? `${user.id}@clerk-user.local`,
      firstName: user.firstName ?? null,
      lastName: user.lastName ?? null,
      imageUrl: user.imageUrl ?? null,
    };
  } catch {
    return null;
  }
}

export { isClerkEnabled, ANONYMOUS_USER_ID };
