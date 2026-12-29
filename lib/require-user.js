import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// login না থাকলে login পেজে পাঠায় (server-এ চেক হয়, তাই reload-এ সমস্যা নেই)
export async function requireUser(path) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect(`/login?redirect=${path}`);
  return session.user;
}