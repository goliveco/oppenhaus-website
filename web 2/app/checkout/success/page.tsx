"use client";
import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutSuccessInner />
    </Suspense>
  );
}

function CheckoutSuccessInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Paystack redirects back with ?reference=…; verify it before declaring success.
  const reference = searchParams.get("reference") || searchParams.get("trxref");
  const [state, setState] = useState<"verifying" | "success" | "failed">(reference ? "verifying" : "success");
  const [plan, setPlan] = useState(searchParams.get("plan") === "expert" ? "expert" : "seeker");

  useEffect(() => {
    if (!reference) return;
    fetch("/api/checkout/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) {
          if (d.plan) setPlan(d.plan);
          setState("success");
        } else {
          setState("failed");
        }
      })
      .catch(() => setState("failed"));
  }, [reference]);

  const planName = plan === "expert" ? "Expert Listing" : "Premium Access";
  const goForYou = () => router.push("/for-you");
  const goDirectory = () => router.push("/directory");
  const goCheckout = () => router.push(`/checkout?plan=${plan}`);

  if (state === "verifying") {
    return (
      <div className="pg" style={{ minHeight: "calc(100vh - 70px)", background: "#02095B", color: "#CAD4F2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, letterSpacing: ".4px" }}>
        Confirming your payment with Paystack…
      </div>
    );
  }

  if (state === "failed") {
    return (
      <div className="pg">
        <section className="pad-x" style={{ minHeight: "calc(100vh - 70px)", background: "#02095B", color: "#F4F8FE", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <div style={{ maxWidth: 480 }}>
            <h1 style={{ margin: 0, fontSize: "clamp(24px,3vw,32px)", fontWeight: 800, color: "#fff", letterSpacing: "-.5px" }}>Payment not confirmed</h1>
            <p style={{ margin: "14px auto 0", fontSize: 15.5, color: "#CAD4F2", lineHeight: 1.6 }}>
              We couldn&apos;t verify this payment. If you were charged, it may take a moment — check your dashboard shortly. Otherwise you can try again.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
              <button className="opp-btn" onClick={goCheckout} style={{ background: "#A5D7FC", color: "#02095B", padding: "13px 24px", borderRadius: 8, fontSize: 14.5, fontWeight: 700 }}>Try again</button>
              <button className="opp-btn opp-ghost" onClick={goForYou} style={{ background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: "12px 24px", borderRadius: 8, fontSize: 14, fontWeight: 600 }}>My dashboard</button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pg">
<section className="pad-x" style={{minHeight: "calc(100vh - 70px)", background: "#02095B", color: "#F4F8FE", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", position: "relative", overflow: "hidden"}}>
  <div style={{position: "absolute", inset: "0", background: "radial-gradient(120% 90% at 50% 0%,rgba(26,44,195,.4),transparent 55%)"}}></div>
  <div style={{position: "relative", maxWidth: "520px"}}>
    <div style={{width: "72px", height: "72px", margin: "0 auto", borderRadius: "50%", background: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", color: "#02095B"}}>
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
        <path d="M20 6L9 17l-5-5"></path>
      </svg>
    </div>
    <h1 style={{margin: "26px 0 0", fontSize: "clamp(26px,3.4vw,36px)", fontWeight: "800", color: "#fff", letterSpacing: "-.5px"}}>
      You&apos;re all set, welcome aboard
    </h1>
    <p style={{margin: "14px auto 0", fontSize: "16px", color: "#CAD4F2", lineHeight: "1.6", maxWidth: "420px"}}>
      {`Your ${planName} subscription is active. A receipt is on its way to your inbox.`}
    </p>
    <div style={{display: "flex", gap: "14px", justifyContent: "center", marginTop: "30px", flexWrap: "wrap"}}>
      <button className="opp-btn" onClick={goForYou} style={{background: "#A5D7FC", color: "#02095B", padding: "14px 26px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "700", letterSpacing: ".3px"}}>
        Go to my dashboard
      </button>
      <button className="opp-btn opp-ghost" onClick={goDirectory} style={{background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: "13px 26px", borderRadius: "8px", fontSize: "14px", fontWeight: "600"}}>
        Browse experts
      </button>
    </div>
  </div>
</section>
    </div>
  );
}
