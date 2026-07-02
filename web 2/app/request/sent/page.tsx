"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function RequestSentPage() {
  const router = useRouter();
  const goForYou = () => router.push("/for-you");
  const goDirectory = () => router.push("/directory");

  return (
    <div className="pg">
<section className="pad-x" style={{minHeight: "calc(100vh - 70px)", background: "#F4F8FE", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "48px", paddingBottom: "60px"}}>
  <div style={{maxWidth: "560px", width: "100%", textAlign: "center"}}>
    <div style={{width: "68px", height: "68px", margin: "0 auto", borderRadius: "50%", background: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff"}}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"></path>
      </svg>
    </div>
    <h1 style={{margin: "24px 0 0", fontSize: "clamp(24px,3vw,34px)", fontWeight: "800", color: "#0B1030", letterSpacing: "-.5px"}}>
      Request sent
    </h1>
    <p style={{margin: "14px auto 0", fontSize: "16px", color: "#4B564F", lineHeight: "1.65", maxWidth: "440px"}}>
      A real person is reviewing your request now. We&apos;ll match you with the best-fit vetted experts — usually within one business day.
    </p>
    <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "14px", padding: "22px 26px", margin: "28px auto 0", maxWidth: "440px", display: "flex", gap: "14px", alignItems: "center", textAlign: "left"}}>
      <div style={{width: "44px", height: "44px", borderRadius: "10px", background: "#EAF1FB", color: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="14" rx="2"></rect>
          <path d="M3 7l9 6 9-6"></path>
        </svg>
      </div>
      <div>
        <div style={{fontSize: "14.5px", fontWeight: "600", color: "#0B1030"}}>
          Check your inbox
        </div>
        <div style={{fontSize: "13px", color: "#7484AE", marginTop: "2px"}}>
          We&apos;ve emailed you a copy and next steps.
        </div>
      </div>
    </div>
    <div style={{display: "flex", gap: "14px", justifyContent: "center", marginTop: "28px", flexWrap: "wrap"}}>
      <button className="opp-btn" onClick={goForYou} style={{background: "#1A2CC3", color: "#fff", padding: "13px 26px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "600"}}>
        Track in my dashboard
      </button>
      <button className="opp-btn opp-ghost" onClick={goDirectory} style={{background: "transparent", color: "#0B1030", border: "1px solid #C2D2E8", padding: "12px 26px", borderRadius: "8px", fontSize: "14px", fontWeight: "600"}}>
        Keep browsing
      </button>
    </div>
  </div>
</section>
    </div>
  );
}
