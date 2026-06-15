import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

// Root redirect: signed-in users → dashboard, others → landing
export default async function RootRedirect() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }
  // Landing page is served by app/page.tsx which doesn't redirect
  redirect("/");
}
