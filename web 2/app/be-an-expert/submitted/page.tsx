"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function ApplicationSubmittedPage() {
  const router = useRouter();
  const goHome = () => router.push("/");

  return (
    <div className="pg">
<section className="pad-x" style={{minHeight: "calc(100vh - 70px)", background: "#F4F8FE", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "48px", paddingBottom: "60px"}}>
  <div style={{maxWidth: "640px", width: "100%", textAlign: "center"}}>
    <div style={{width: "68px", height: "68px", margin: "0 auto", borderRadius: "16px", background: "#EAF1FB", display: "flex", alignItems: "center", justifyContent: "center", color: "#1A2CC3"}}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
        <path d="M9 12l2 2 4-4"></path>
      </svg>
    </div>
    <h1 style={{margin: "24px 0 0", fontSize: "clamp(24px,3vw,34px)", fontWeight: "800", color: "#0B1030", letterSpacing: "-.5px"}}>
      Application received
    </h1>
    <p style={{margin: "14px auto 0", fontSize: "16px", color: "#4B564F", lineHeight: "1.65", maxWidth: "460px"}}>
      Thank you. Our standards panel will review your details and documents — you&apos;ll hear from us within 3–5 business days.
    </p>
    <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "14px", padding: "26px 28px", margin: "32px auto 0", maxWidth: "520px", textAlign: "left"}}>
      <div style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", fontWeight: "700", marginBottom: "18px"}}>
        WHAT HAPPENS NEXT
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: "18px"}}>
        <div style={{display: "flex", gap: "14px", alignItems: "flex-start"}}>
          <div style={{width: "28px", height: "28px", borderRadius: "50%", background: "#1A2CC3", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
          </div>
          <div>
            <div style={{fontSize: "15px", fontWeight: "600", color: "#0B1030"}}>
              Application submitted
            </div>
            <div style={{fontSize: "13px", color: "#7484AE", marginTop: "2px"}}>
              Done just now
            </div>
          </div>
        </div>
        <div style={{display: "flex", gap: "14px", alignItems: "flex-start"}}>
          <div style={{width: "28px", height: "28px", borderRadius: "50%", background: "#EAF1FB", color: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontSize: "12px", fontWeight: "700", border: "2px solid #1A2CC3"}}>
            2
          </div>
          <div>
            <div style={{fontSize: "15px", fontWeight: "600", color: "#0B1030"}}>
              Document verification
            </div>
            <div style={{fontSize: "13px", color: "#7484AE", marginTop: "2px"}}>
              In review — 3–5 business days
            </div>
          </div>
        </div>
        <div style={{display: "flex", gap: "14px", alignItems: "flex-start"}}>
          <div style={{width: "28px", height: "28px", borderRadius: "50%", background: "#EAF1FB", color: "#9DB6DC", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontSize: "12px", fontWeight: "700"}}>
            3
          </div>
          <div>
            <div style={{fontSize: "15px", fontWeight: "600", color: "#0B1030"}}>
              Tier assigned 
              &
               billing starts
            </div>
            <div style={{fontSize: "13px", color: "#7484AE", marginTop: "2px"}}>
              $23.99/mo begins only after approval
            </div>
          </div>
        </div>
        <div style={{display: "flex", gap: "14px", alignItems: "flex-start"}}>
          <div style={{width: "28px", height: "28px", borderRadius: "50%", background: "#EAF1FB", color: "#9DB6DC", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontSize: "12px", fontWeight: "700"}}>
            4
          </div>
          <div>
            <div style={{fontSize: "15px", fontWeight: "600", color: "#0B1030"}}>
              Profile goes live
            </div>
            <div style={{fontSize: "13px", color: "#7484AE", marginTop: "2px"}}>
              You start receiving introductions
            </div>
          </div>
        </div>
      </div>
    </div>
    <button className="opp-btn" onClick={goHome} style={{marginTop: "26px", background: "#1A2CC3", color: "#fff", padding: "13px 26px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "600"}}>
      Back to home
    </button>
  </div>
</section>
    </div>
  );
}
