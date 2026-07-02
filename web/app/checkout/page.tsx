"use client";
import React, { Suspense } from "react";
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

  const goForYou = () => router.push("/for-you");
  const payNow = () => router.push(`/checkout/success?plan=${plan}`);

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
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            CARDHOLDER NAME
          </label>
          <input type="text" placeholder="Jane Mwende" style={{width: "100%", marginTop: "7px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "14.5px", background: "#fff", outline: "none"}} />
        </div>
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            CARD NUMBER
          </label>
          <div style={{display: "flex", alignItems: "center", gap: "10px", marginTop: "7px", padding: "0 14px", border: "1px solid #C2D2E8", borderRadius: "8px", background: "#fff"}}>
            <input type="text" placeholder="1234 1234 1234 1234" style={{flex: "1", padding: "13px 0", border: "none", outline: "none", fontSize: "14.5px", background: "transparent"}} />
            <svg width="30" height="20" viewBox="0 0 36 24" fill="none">
              <rect width="36" height="24" rx="3" fill="#EAF1FB"></rect>
              <circle cx="15" cy="12" r="6" fill="#1A2CC3" opacity=".85"></circle>
              <circle cx="22" cy="12" r="6" fill="#02095B" opacity=".65"></circle>
            </svg>
          </div>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px"}}>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
              EXPIRY
            </label>
            <input type="text" placeholder="MM / YY" style={{width: "100%", marginTop: "7px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "14.5px", background: "#fff", outline: "none"}} />
          </div>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
              CVC
            </label>
            <input type="text" placeholder="123" style={{width: "100%", marginTop: "7px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "14.5px", background: "#fff", outline: "none"}} />
          </div>
        </div>
        <div style={{display: "flex", alignItems: "center", gap: "12px", margin: "2px 0"}}>
          <div style={{flex: "1", height: "1px", background: "#D7E3F4"}}></div>
          <span style={{fontSize: "12px", color: "#9DB6DC"}}>
            or pay with
          </span>
          <div style={{flex: "1", height: "1px", background: "#D7E3F4"}}></div>
        </div>
        <div style={{display: "flex", gap: "10px"}}>
          <button className="opp-btn" onClick={payNow} style={{flex: "1", background: "#fff", color: "#0B1030", border: "1px solid #C2D2E8", padding: "12px", borderRadius: "8px", fontSize: "13.5px", fontWeight: "700"}}>
            M-Pesa
          </button>
          <button className="opp-btn" onClick={payNow} style={{flex: "1", background: "#fff", color: "#0B1030", border: "1px solid #C2D2E8", padding: "12px", borderRadius: "8px", fontSize: "13.5px", fontWeight: "700"}}>
            PayPal
          </button>
        </div>
        <button className="opp-btn" onClick={payNow} style={{background: "#1A2CC3", color: "#fff", padding: "15px", borderRadius: "8px", fontSize: "15px", fontWeight: "700", letterSpacing: ".3px", marginTop: "4px"}}>
          {`Pay $${planPrice} / month`}
        </button>
        <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#7B857D", justifyContent: "center"}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2">
            <rect x="5" y="11" width="14" height="9" rx="2"></rect>
            <path d="M8 11V7a4 4 0 018 0v4"></path>
          </svg>
          256-bit encrypted · powered by your payment provider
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
