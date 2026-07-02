"use client";
import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutInner />
    </Suspense>
  );
}

function CheckoutInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") === "expert" ? "expert" : "seeker";
  const planName = plan === "expert" ? "Expert Listing" : "Premium Access";
  const planPrice = plan === "expert" ? "23.99" : "9.99";
  const planBlurb = plan === "expert"
    ? "Your verified profile goes live and starts receiving client introductions."
    : "Unlimited expert profiles, introductions and full verification details.";

  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/me").then((r) => r.json()).then((me) => setSignedIn(Boolean(me.signedIn))).catch(() => setSignedIn(false));
  }, []);

  const goForYou = () => router.push("/for-you");

  // Kicks off the real Paystack checkout: the server initializes the
  // transaction and we redirect to Paystack's hosted payment page
  // (cards and M-Pesa are offered there).
  async function payNow() {
    setError(null);
    if (signedIn === false) {
      router.push("/for-you");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (res.status === 401) {
        router.push("/for-you");
        return;
      }
      if (!res.ok || !data.url) throw new Error(data.error || "Could not start checkout");
      window.location.href = data.url; // → Paystack hosted checkout
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start checkout — please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="pg">
<section className="req-layout" style={{minHeight: "calc(100vh - 70px)"}}>
  <div className="pad-x" style={{paddingTop: "48px", paddingBottom: "60px", background: "#F4F8FE", display: "flex", alignItems: "flex-start", justifyContent: "center"}}>
    <div style={{maxWidth: "480px", width: "100%"}}>
      <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#1A2CC3", marginBottom: "14px"}}>
        <span className="opp-link" onClick={goForYou} style={{color: "#1A2CC3"}}>
          For You
        </span>
        /
         Checkout
      </div>
      <h1 style={{margin: "0", fontSize: "clamp(24px,3vw,32px)", fontWeight: "800", color: "#0B1030", lineHeight: "1.05", letterSpacing: "-.5px"}}>
        Complete your subscription
      </h1>
      <p style={{margin: "12px 0 0", fontSize: "15px", color: "#4B564F", lineHeight: "1.6"}}>
        Secure checkout. Cancel anytime from your dashboard.
      </p>
      <div style={{marginTop: "26px", display: "flex", flexDirection: "column", gap: "15px"}}>
        {signedIn === false && (
          <div style={{background: "#FFF8E1", border: "1px solid #F5D77E", color: "#7A5B00", borderRadius: 8, padding: "13px 16px", fontSize: "13.5px", lineHeight: 1.55}}>
            You need an account first so your subscription is linked to you.{" "}
            <span className="opp-link" onClick={goForYou} style={{fontWeight: 700, textDecoration: "underline", color: "#7A5B00"}}>Create one or sign in</span>, then come back — it takes under a minute.
          </div>
        )}
        <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: 12, padding: "20px 22px"}}>
          <div style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: 700, marginBottom: 10}}>HOW PAYMENT WORKS</div>
          <div style={{display: "flex", flexDirection: "column", gap: 10, fontSize: "14px", color: "#3C4842", lineHeight: 1.55}}>
            <div style={{display: "flex", gap: 10}}><span style={{color: "#1A2CC3", fontWeight: 700}}>1.</span> Click the button below — you&apos;ll be taken to Paystack&apos;s secure checkout.</div>
            <div style={{display: "flex", gap: 10}}><span style={{color: "#1A2CC3", fontWeight: 700}}>2.</span> Pay with your card or M-Pesa, whichever you prefer.</div>
            <div style={{display: "flex", gap: 10}}><span style={{color: "#1A2CC3", fontWeight: 700}}>3.</span> You&apos;re brought straight back here with your plan active.</div>
          </div>
        </div>
        {error && (
          <div style={{background: "#FEF2F2", border: "1px solid #FECACA", color: "#B91C1C", borderRadius: 8, padding: "11px 14px", fontSize: "13.5px", lineHeight: 1.5}}>
            {error}
          </div>
        )}
        <button className="opp-btn" onClick={payNow} disabled={busy} style={{background: "#1A2CC3", color: "#fff", padding: "15px", borderRadius: "8px", fontSize: "15px", fontWeight: "700", letterSpacing: ".3px", marginTop: "4px", opacity: busy ? 0.6 : 1}}>
          {busy ? "Starting secure checkout…" : signedIn === false ? "Sign in to continue" : `Pay $${planPrice} / month with Paystack`}
        </button>
        <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#7B857D", justifyContent: "center"}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2">
            <rect x="5" y="11" width="14" height="9" rx="2"></rect>
            <path d="M8 11V7a4 4 0 018 0v4"></path>
          </svg>
          Secured by Paystack · cards &amp; M-Pesa · cancel anytime
        </div>
      </div>
    </div>
  </div>
  <div className="pad-x" style={{background: "#02095B", color: "#F4F8FE", paddingTop: "48px", paddingBottom: "60px", position: "relative", overflow: "hidden"}}>
    <div style={{position: "absolute", inset: "0", opacity: ".06", backgroundImage: "repeating-linear-gradient(135deg,#A5D7FC 0 1px,transparent 1px 28px)"}}></div>
    <div style={{position: "relative", maxWidth: "400px"}}>
      <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "2.6px", marginBottom: "20px"}}>
        ORDER SUMMARY
      </div>
      <div style={{background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "14px", padding: "24px 26px"}}>
        <div style={{display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px"}}>
          <span style={{fontSize: "17px", fontWeight: "700", color: "#fff", lineHeight: "1.25"}}>
            {planName}
          </span>
          <span style={{fontSize: "17px", fontWeight: "700", color: "#fff", whiteSpace: "nowrap"}}>
            {`$${planPrice}`}
          </span>
        </div>
        <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.55", marginTop: "10px"}}>
          {planBlurb}
        </div>
        <div style={{height: "1px", background: "#1E2A78", margin: "20px 0"}}></div>
        <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2"}}>
          <span>
            Billed monthly
          </span>
          <span>
            {`$${planPrice}`}
          </span>
        </div>
        <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2", marginTop: "8px"}}>
          <span>
            Tax
          </span>
          <span>
            Incl.
          </span>
        </div>
        <div style={{height: "1px", background: "#1E2A78", margin: "16px 0"}}></div>
        <div style={{display: "flex", justifyContent: "space-between", fontSize: "16px", fontWeight: "700", color: "#fff"}}>
          <span>
            Due today
          </span>
          <span>
            {`$${planPrice}`}
          </span>
        </div>
      </div>
      <div style={{marginTop: "22px", display: "flex", flexDirection: "column", gap: "12px"}}>
        <div style={{display: "flex", gap: "11px", alignItems: "center", fontSize: "13.5px", color: "#E7EEFB"}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4">
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          Cancel anytime, no lock-in
        </div>
        <div style={{display: "flex", gap: "11px", alignItems: "center", fontSize: "13.5px", color: "#E7EEFB"}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4">
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          Instant access after payment
        </div>
        <div style={{display: "flex", gap: "11px", alignItems: "center", fontSize: "13.5px", color: "#E7EEFB"}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4">
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          Secure, encrypted payment
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  );
}
