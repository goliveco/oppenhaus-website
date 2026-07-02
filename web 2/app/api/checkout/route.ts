import { getSubscriptionState } from "@/lib/subscription";
import { initializeTransaction, PLANS, type PlanKey } from "@/lib/paystack";

// Starts a Paystack checkout for the signed-in user and returns the hosted
// payment page URL to redirect to.
export async function POST(request: Request) {
  const { plan } = (await request.json().catch(() => ({}))) as { plan?: string };
  if (plan !== "seeker" && plan !== "expert") {
    return Response.json({ error: "Unknown plan" }, { status: 400 });
  }

  const state = await getSubscriptionState();
  if (!state.userId || !state.email) {
    return Response.json({ error: "signin_required" }, { status: 401 });
  }

  const origin = new URL(request.url).origin;
  try {
    const tx = await initializeTransaction({
      email: state.email,
      plan: plan as PlanKey,
      userId: state.userId,
      callbackUrl: `${origin}/checkout/success`,
    });
    return Response.json({ url: tx.authorization_url, reference: tx.reference, plan: PLANS[plan as PlanKey].name });
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "Payment initialization failed" }, { status: 502 });
  }
}
