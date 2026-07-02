"use client";
import React from "react";
import { useRouter } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";

export default function ContactPage() {
  const router = useRouter();
  const goHome = () => router.push("/");

  return (
    <div className="pg">
<section className="req-layout" style={{minHeight: "calc(100vh - 70px)"}}>
  <div className="pad-x" style={{paddingTop: "48px", paddingBottom: "60px", background: "#F4F8FE"}}>
    <div style={{maxWidth: "560px", marginLeft: "auto", marginRight: "auto"}}>
      <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#1A2CC3", marginBottom: "14px"}}>
        <span className="opp-link" onClick={goHome} style={{color: "#1A2CC3"}}>
          Home
        </span>
        /
         Contact
      </div>
      <h1 style={{margin: "0", fontSize: "clamp(26px,3.4vw,38px)", fontWeight: "700", color: "#0B1030", lineHeight: "1.05", letterSpacing: "-.5px"}}>
        Talk to Oppenhaus
      </h1>
      <p style={{margin: "14px 0 0", fontSize: "15.5px", color: "#4B564F", lineHeight: "1.6"}}>
        Whether you&apos;re looking for an expert, want to be listed, or are exploring investment with Oppenhaus Group — we&apos;d love to hear from you.
      </p>
      <div style={{marginTop: "30px", display: "flex", flexDirection: "column", gap: "18px"}}>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px"}}>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              YOUR NAME
            </label>
            <input type="text" placeholder="Jane Mwende" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", background: "#fff", outline: "none"}} />
          </div>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              EMAIL OR PHONE
            </label>
            <input type="text" placeholder="+254 7…" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", background: "#fff", outline: "none"}} />
          </div>
        </div>
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
            I&apos;M HERE TO…
          </label>
          <select style={{width: "100%", marginTop: "8px", padding: "13px 12px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", background: "#fff", outline: "none"}}>
            <option>
              Find an expert
            </option>
            <option>
              Be listed as an expert
            </option>
            <option>
              Explore investment with Oppenhaus Group
            </option>
            <option>
              Press / media
            </option>
            <option>
              Something else
            </option>
          </select>
        </div>
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
            MESSAGE
          </label>
          <textarea rows={4} placeholder="Tell us how we can help…" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", background: "#fff", outline: "none", resize: "vertical"}}></textarea>
        </div>
        <button className="opp-btn" onClick={goHome} style={{background: "#1A2CC3", color: "#fff", padding: "15px", borderRadius: "8px", fontSize: "15px", fontWeight: "600", letterSpacing: ".4px"}}>
          Send message
        </button>
      </div>
    </div>
  </div>
  <div className="pad-x" style={{background: "#02095B", color: "#F4F8FE", paddingTop: "48px", paddingBottom: "60px", position: "relative", overflow: "hidden"}}>
    <div style={{position: "absolute", inset: "0", opacity: ".06", backgroundImage: "repeating-linear-gradient(135deg,#A5D7FC 0 1px,transparent 1px 28px)"}}></div>
    <div style={{position: "relative", maxWidth: "420px"}}>
      <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "3px", marginBottom: "22px"}}>
        GET IN TOUCH
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
        <div style={{display: "flex", gap: "14px"}}>
          <div style={{width: "42px", height: "42px", border: "1.4px solid #1A2CC3", borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#A5D7FC"}}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21s7-5.7 7-11a7 7 0 10-14 0c0 5.3 7 11 7 11z"></path>
              <circle cx="12" cy="10" r="2.5"></circle>
            </svg>
          </div>
          <div>
            <div style={{fontWeight: "600", fontSize: "15.5px", color: "#fff"}}>
              Head office
            </div>
            <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.5", marginTop: "3px"}}>
              Westlands, Nairobi, Kenya
            </div>
          </div>
        </div>
        <div style={{display: "flex", gap: "14px"}}>
          <div style={{width: "42px", height: "42px", border: "1.4px solid #1A2CC3", borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#A5D7FC"}}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="5" width="18" height="14" rx="2"></rect>
              <path d="M3 7l9 6 9-6"></path>
            </svg>
          </div>
          <div>
            <div style={{fontWeight: "600", fontSize: "15.5px", color: "#fff"}}>
              Email
            </div>
            <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.5", marginTop: "3px"}}>
              hello@oppenhaus.com
            </div>
          </div>
        </div>
        <div style={{display: "flex", gap: "14px"}}>
          <div style={{width: "42px", height: "42px", border: "1.4px solid #1A2CC3", borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#A5D7FC"}}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"></path>
            </svg>
          </div>
          <div>
            <div style={{fontWeight: "600", fontSize: "15.5px", color: "#fff"}}>
              Phone
            </div>
            <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.5", marginTop: "3px"}}>
              +254 700 000 000
            </div>
          </div>
        </div>
      </div>
      <div style={{marginTop: "32px", borderRadius: "12px", overflow: "hidden", border: "1px solid #1A2CC3", position: "relative", height: "180px", background: "#03082E"}}>
        <ImageSlot id="contact-map" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3A4AB8", fontSize: "12px", letterSpacing: "1.5px", pointerEvents: "none"}}>
          MAP
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  );
}
