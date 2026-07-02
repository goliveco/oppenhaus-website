import { getSubscriptionState } from "@/lib/subscription";

// Lightweight session probe for client components.
export async function GET() {
  const s = await getSubscriptionState();
  return Response.json({
    signedIn: Boolean(s.userId),
    email: s.email,
    fullName: s.fullName,
    seekerActive: s.seekerActive,
    expertActive: s.expertActive,
  });
}
