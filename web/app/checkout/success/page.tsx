"use client";
import React, { Suspense } from "react";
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
  const plan = searchParams.get("plan") === "expert" ? "expert" : "seeker";
  const planName = plan === "expert" ? "Expert Listing" : "Premium Access";
  const goForYou = () => router.push("/for-you");
  const goDirectory = () => router.push("/directory");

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
