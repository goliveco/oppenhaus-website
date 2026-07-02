// Paystack REST helpers (server-only — uses the secret key).
// Prices are charged in the plan currency configured in your Paystack dashboard.

const PAYSTACK_BASE = "https://api.paystack.co";

export const PLANS = {
  seeker: {
    name: "Premium Access",
    usd: 9.99,
    envPlanCode: "PAYSTACK_PLAN_SEEKER",
    blurb: "Unlimited expert profiles, introductions and full verification details.",
  },
  expert: {
    name: "Expert Listing",
    usd: 23.99,
    envPlanCode: "PAYSTACK_PLAN_EXPERT",
    blurb: "Your verified profile goes live and starts receiving client introductions.",
  },
} as const;

export type PlanKey = keyof typeof PLANS;

async function paystackFetch(path: string, init?: RequestInit) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) throw new Error("PAYSTACK_SECRET_KEY is not set");
  const res = await fetch(`${PAYSTACK_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  const body = await res.json();
  if (!res.ok || body.status === false) {
    throw new Error(body.message || `Paystack error ${res.status}`);
  }
  return body;
}

// Starts a checkout. If a PAYSTACK_PLAN_* code is configured the charge is a
// recurring subscription; otherwise it falls back to a one-off charge of the
// USD price (in cents) so the flow still works before plans are created.
export async function initializeTransaction(opts: {
  email: string;
  plan: PlanKey;
  userId: string;
  callbackUrl: string;
}) {
  const plan = PLANS[opts.plan];
  const planCode = process.env[plan.envPlanCode];

  const payload: Record<string, unknown> = {
    email: opts.email,
    callback_url: opts.callbackUrl,
    metadata: { user_id: opts.userId, plan: opts.plan },
  };
  if (planCode) {
    payload.plan = planCode; // recurring subscription; amount comes from the plan
  } else {
    payload.amount = Math.round(plan.usd * 100);
    payload.currency = "USD";
  }

  const body = await paystackFetch("/transaction/initialize", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return body.data as { authorization_url: string; access_code: string; reference: string };
}

export async function verifyTransaction(reference: string) {
  const body = await paystackFetch(`/transaction/verify/${encodeURIComponent(reference)}`);
  return body.data as {
    status: string;
    reference: string;
    amount: number;
    currency: string;
    customer?: { customer_code?: string; email?: string };
    plan_object?: { plan_code?: string };
    metadata?: { user_id?: string; plan?: string };
    paid_at?: string;
  };
}

// Verifies the x-paystack-signature header on webhook payloads.
export async function isValidWebhookSignature(rawBody: string, signature: string | null) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || !signature) return false;
  const { createHmac } = await import("crypto");
  const hash = createHmac("sha512", secret).update(rawBody).digest("hex");
  return hash === signature;
}
