"use client";
import React from "react";
import { useRouter } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";

export default function VettingStandardPage() {
  const router = useRouter();
  const goDirectory = () => router.push("/directory");
  const goBeExpert = () => router.push("/be-an-expert");

  return (
    <div className="pg">
<section style={{position: "relative", background: "linear-gradient(125deg,#2A45E0 0%,#1A2CC3 28%,#0F1F86 60%,#02095B 100%)", color: "#F4F8FE", overflow: "hidden"}}>
  <div style={{position: "absolute", inset: "0", background: "radial-gradient(90% 70% at 100% 100%,rgba(2,9,91,.55),transparent 60%)"}}></div>
  <div className="vet-hero split-hero" style={{position: "relative", maxWidth: "1280px", margin: "0 auto", gridTemplateColumns: "1.02fr .98fr", alignItems: "center", gap: "0"}}>
    <div className="hero-pad" style={{paddingTop: "70px", paddingBottom: "70px"}}>
      <div style={{display: "inline-flex", alignItems: "center", gap: "9px", color: "#A5D7FC", fontSize: "12px", letterSpacing: "2.6px", marginBottom: "22px"}}>
        <span style={{width: "26px", height: "1px", background: "#A5D7FC"}}></span>
        THE OPPENHAUS STANDARD
      </div>
      <h1 style={{margin: "0", color: "#FFFFFF", fontWeight: "900", lineHeight: "1.02", letterSpacing: "-1px", fontSize: "clamp(38px,5.4vw,68px)"}}>
        Trust isn&apos;t claimed.
        <br />
        It&apos;s verified.
      </h1>
      <p style={{margin: "26px 0 0", color: "#DCE6FB", fontSize: "clamp(15px,1.5vw,18px)", lineHeight: "1.6", maxWidth: "460px"}}>
        When it comes to real estate, you want certainty — not risk. Every expert on Oppenhaus earns one of four tiers, and keeps it only by upholding our standard, year after year.
      </p>
      <div style={{display: "flex", gap: "14px", marginTop: "34px", flexWrap: "wrap"}}>
        <button className="opp-btn" onClick={goDirectory} style={{background: "#CFE0FF", color: "#02095B", padding: "15px 30px", borderRadius: "999px", fontSize: "15px", fontWeight: "700", letterSpacing: ".2px"}}>
          Find an expert
        </button>
        <button className="opp-btn" onClick={goBeExpert} style={{color: "#F4F8FE", border: "1px solid rgba(207,224,255,.5)", padding: "14px 30px", borderRadius: "999px", fontSize: "15px", fontWeight: "600", letterSpacing: ".2px", backgroundColor: "#00000000", borderColor: "#A5D7FD80"}}>
          Apply for vetting
        </button>
      </div>
    </div>
    <div className="vet-mosaic" style={{position: "relative", alignSelf: "stretch", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", padding: "26px 40px 26px 0"}}>
      <div style={{display: "flex", flexDirection: "column", gap: "16px", transform: "translateY(-18px)"}}>
        <div style={{position: "relative", height: "150px", borderRadius: "16px", overflow: "hidden", background: "#0A1466"}}>
          <ImageSlot id="vet-m1" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" fit="cover" placeholder="" />
        </div>
        <div style={{position: "relative", height: "300px", borderRadius: "16px", overflow: "hidden", background: "#0A1466"}}>
          <ImageSlot id="vet-m2" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" fit="cover" placeholder="" />
        </div>
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: "16px", transform: "translateY(26px)"}}>
        <div style={{position: "relative", height: "300px", borderRadius: "16px", overflow: "hidden", background: "#0A1466"}}>
          <ImageSlot id="vet-m3" style={{position: "absolute", inset: "0", width: "316px", height: "345px", left: "-27px", top: "-17px"}} shape="rect" fit="cover" placeholder="" />
        </div>
        <div style={{position: "relative", height: "150px", borderRadius: "16px", overflow: "hidden", background: "#0A1466"}}>
          <ImageSlot id="vet-m4" style={{position: "absolute", inset: "0", width: "289px", height: "160px"}} shape="rect" fit="cover" placeholder="" />
        </div>
      </div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "820px", margin: "0 auto", textAlign: "center"}}>
  <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "16px"}}>
    WHY IT MATTERS
  </div>
  <h2 style={{margin: "0", fontSize: "clamp(22px,3vw,32px)", fontWeight: "700", color: "#0B1030", lineHeight: "1.3", letterSpacing: "-.3px"}}>
    Anyone can list themselves online. Oppenhaus exists for the opposite reason — to prove, before you ever meet, that an expert is who they say they are.
  </h2>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4", borderBottom: "1px solid #D7E3F4"}}>
  <div className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
    <div style={{textAlign: "center", maxWidth: "600px", margin: "0 auto 44px"}}>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "10px"}}>
        FOUR TIERS OF TRUST
      </div>
      <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px"}}>
        Every badge is earned in order
      </h2>
    </div>
    <div className="tier-ladder" style={{display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", alignItems: "end"}}>
      <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "16px", padding: "24px 22px", display: "flex", flexDirection: "column", gap: "14px", minHeight: "230px", justifyContent: "flex-end"}}>
        <div style={{width: "52px", height: "52px", borderRadius: "13px", background: "#EAF1FB", display: "flex", alignItems: "center", justifyContent: "center", color: "#1A2CC3"}}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
        </div>
        <div style={{display: "flex", gap: "7px", alignItems: "center"}}>
          <span style={{fontSize: "11px", fontWeight: "700", color: "#1A2CC3", letterSpacing: "1px"}}>
            TIER 1
          </span>
          <div style={{flex: "1", height: "5px", borderRadius: "3px", background: "linear-gradient(90deg,#1A2CC3 25%,#D7E3F4 25%)"}}></div>
        </div>
        <div>
          <div style={{fontSize: "17px", fontWeight: "700", color: "#0B1030", lineHeight: "1.2"}}>
            Oppenhaus Verified
          </div>
          <p style={{margin: "7px 0 0", fontSize: "13px", color: "#5C665F", lineHeight: "1.55"}}>
            Identity, licence and core documents confirmed against source registries.
          </p>
        </div>
      </div>
      <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "16px", padding: "24px 22px", display: "flex", flexDirection: "column", gap: "14px", minHeight: "275px", justifyContent: "flex-end"}}>
        <div style={{width: "52px", height: "52px", borderRadius: "13px", background: "#EAF1FB", display: "flex", alignItems: "center", justifyContent: "center", color: "#1A2CC3"}}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
        </div>
        <div style={{display: "flex", gap: "7px", alignItems: "center"}}>
          <span style={{fontSize: "11px", fontWeight: "700", color: "#1A2CC3", letterSpacing: "1px"}}>
            TIER 2
          </span>
          <div style={{flex: "1", height: "5px", borderRadius: "3px", background: "linear-gradient(90deg,#1A2CC3 50%,#D7E3F4 50%)"}}></div>
        </div>
        <div>
          <div style={{fontSize: "17px", fontWeight: "700", color: "#0B1030", lineHeight: "1.2"}}>
            Oppenhaus Vetted
          </div>
          <p style={{margin: "7px 0 0", fontSize: "13px", color: "#5C665F", lineHeight: "1.55"}}>
            Adds a reviewed track record and checked client references — demonstrated experience.
          </p>
        </div>
      </div>
      <div className="opp-card" style={{background: "#fff", border: "1px solid #C2D2E8", borderRadius: "16px", padding: "24px 22px", display: "flex", flexDirection: "column", gap: "14px", minHeight: "320px", justifyContent: "flex-end", boxShadow: "0 18px 40px rgba(2,9,91,.12)"}}>
        <div style={{width: "52px", height: "52px", borderRadius: "13px", background: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff"}}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
        </div>
        <div style={{display: "flex", gap: "7px", alignItems: "center"}}>
          <span style={{fontSize: "11px", fontWeight: "700", color: "#1A2CC3", letterSpacing: "1px"}}>
            TIER 3
          </span>
          <div style={{flex: "1", height: "5px", borderRadius: "3px", background: "linear-gradient(90deg,#1A2CC3 75%,#D7E3F4 75%)"}}></div>
        </div>
        <div>
          <div style={{fontSize: "17px", fontWeight: "700", color: "#0B1030", lineHeight: "1.2"}}>
            Preferred Expert
          </div>
          <p style={{margin: "7px 0 0", fontSize: "13px", color: "#5C665F", lineHeight: "1.55"}}>
            Consistently strong outcomes across many clients. Our recommended choice in each category.
          </p>
        </div>
      </div>
      <div className="opp-card" style={{background: "#02095B", border: "1px solid #02095B", borderRadius: "16px", padding: "24px 22px", display: "flex", flexDirection: "column", gap: "14px", minHeight: "365px", justifyContent: "flex-end", boxShadow: "0 22px 48px rgba(2,9,91,.24)"}}>
        <div style={{width: "52px", height: "52px", borderRadius: "13px", background: "rgba(165,215,252,.16)", display: "flex", alignItems: "center", justifyContent: "center", color: "#A5D7FC"}}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
        </div>
        <div style={{display: "flex", gap: "7px", alignItems: "center"}}>
          <span style={{fontSize: "11px", fontWeight: "700", color: "#A5D7FC", letterSpacing: "1px"}}>
            TIER 4
          </span>
          <div style={{flex: "1", height: "5px", borderRadius: "3px", background: "#A5D7FC"}}></div>
        </div>
        <div>
          <div style={{fontSize: "17px", fontWeight: "700", color: "#fff", lineHeight: "1.2"}}>
            Strategic Partner
          </div>
          <p style={{margin: "7px 0 0", fontSize: "13px", color: "#CAD4F2", lineHeight: "1.55"}}>
            A deep, long-term partnership — trusted on our own developments and the highest-stakes work.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
  <div style={{textAlign: "center", maxWidth: "600px", margin: "0 auto 48px"}}>
    <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "10px"}}>
      THE VETTING PROCESS
    </div>
    <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px"}}>
      Four gates before any badge
    </h2>
  </div>
  <div className="step-flow" style={{position: "relative", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px"}}>
    <div className="step-line" style={{position: "absolute", top: "28px", left: "12%", right: "12%", height: "2px", background: "#D7E3F4", zIndex: "0"}}></div>
    <div style={{position: "relative", zIndex: "1", textAlign: "center"}}>
      <div style={{width: "56px", height: "56px", margin: "0 auto", borderRadius: "50%", background: "#1A2CC3", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: "700", boxShadow: "0 0 0 6px #F4F8FE"}}>
        1
      </div>
      <h3 style={{margin: "18px 0 0", fontSize: "16.5px", fontWeight: "700", color: "#0B1030"}}>
        Application 
        &
         identity
      </h3>
      <p style={{margin: "8px auto 0", fontSize: "13.5px", color: "#5C665F", lineHeight: "1.55", maxWidth: "220px"}}>
        Firm details, ID and professional history submitted.
      </p>
    </div>
    <div style={{position: "relative", zIndex: "1", textAlign: "center"}}>
      <div style={{width: "56px", height: "56px", margin: "0 auto", borderRadius: "50%", background: "#1A2CC3", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: "700", boxShadow: "0 0 0 6px #F4F8FE"}}>
        2
      </div>
      <h3 style={{margin: "18px 0 0", fontSize: "16.5px", fontWeight: "700", color: "#0B1030"}}>
        Document verification
      </h3>
      <p style={{margin: "8px auto 0", fontSize: "13.5px", color: "#5C665F", lineHeight: "1.55", maxWidth: "220px"}}>
        Licences and registrations checked against registries.
      </p>
    </div>
    <div style={{position: "relative", zIndex: "1", textAlign: "center"}}>
      <div style={{width: "56px", height: "56px", margin: "0 auto", borderRadius: "50%", background: "#1A2CC3", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: "700", boxShadow: "0 0 0 6px #F4F8FE"}}>
        3
      </div>
      <h3 style={{margin: "18px 0 0", fontSize: "16.5px", fontWeight: "700", color: "#0B1030"}}>
        Track-record review
      </h3>
      <p style={{margin: "8px auto 0", fontSize: "13.5px", color: "#5C665F", lineHeight: "1.55", maxWidth: "220px"}}>
        Past work, outcomes and conduct assessed by our panel.
      </p>
    </div>
    <div style={{position: "relative", zIndex: "1", textAlign: "center"}}>
      <div style={{width: "56px", height: "56px", margin: "0 auto", borderRadius: "50%", background: "#02095B", color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: "700", boxShadow: "0 0 0 6px #F4F8FE"}}>
        4
      </div>
      <h3 style={{margin: "18px 0 0", fontSize: "16.5px", fontWeight: "700", color: "#0B1030"}}>
        Tier 
        &
         annual renewal
      </h3>
      <p style={{margin: "8px auto 0", fontSize: "13.5px", color: "#5C665F", lineHeight: "1.55", maxWidth: "220px"}}>
        A tier is assigned and re-confirmed every year.
      </p>
    </div>
  </div>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4"}}>
  <div className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
    <div className="split-2" style={{alignItems: "center"}}>
      <div style={{position: "relative", height: "340px", borderRadius: "16px", overflow: "hidden", background: "#02095B"}}>
        <ImageSlot id="vet-ethics" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" fit="cover" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(160deg,rgba(2,9,91,.15),rgba(2,9,91,.45))"}}></div>
      </div>
      <div>
        <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "14px"}}>
          THE ETHICS STANDARD
        </div>
        <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px", fontSize: "clamp(24px,3vw,32px)"}}>
          A badge is a responsibility, not a trophy
        </h2>
        <p style={{margin: "16px 0 22px", fontSize: "15.5px", color: "#4B564F", lineHeight: "1.7"}}>
          Every expert commits to honest representation, transparent fees, client-first advice and zero tolerance for fraud. These aren&apos;t guidelines — they&apos;re the terms of staying listed.
        </p>
        <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
          <div style={{display: "flex", gap: "11px", alignItems: "center", fontSize: "14.5px", color: "#1D2522"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.4">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
            Honest, evidence-based representation
          </div>
          <div style={{display: "flex", gap: "11px", alignItems: "center", fontSize: "14.5px", color: "#1D2522"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.4">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
            Transparent, disclosed fees
          </div>
          <div style={{display: "flex", gap: "11px", alignItems: "center", fontSize: "14.5px", color: "#1D2522"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.4">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
            Zero tolerance for fraud or misrepresentation
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
  <div className="split-2 reverse-stack" style={{alignItems: "center"}}>
    <div>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "14px"}}>
        RENEWAL 
        &
         REVIEW
      </div>
      <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px", fontSize: "clamp(24px,3vw,32px)"}}>
        Vetting is never one-and-done
      </h2>
      <p style={{margin: "16px 0 22px", fontSize: "15.5px", color: "#4B564F", lineHeight: "1.7"}}>
        Documents, standing and client feedback are re-checked every year. Any tier can be revoked the moment standards slip — which is exactly why the badge means something.
      </p>
      <div style={{display: "flex", gap: "26px", flexWrap: "wrap"}}>
        <div>
          <div style={{fontSize: "30px", fontWeight: "800", color: "#02095B", letterSpacing: "-.5px"}}>
            Annual
          </div>
          <div style={{fontSize: "12.5px", color: "#7484AE", letterSpacing: ".4px"}}>
            Re-verification cycle
          </div>
        </div>
        <div>
          <div style={{fontSize: "30px", fontWeight: "800", color: "#02095B", letterSpacing: "-.5px"}}>
            100%
          </div>
          <div style={{fontSize: "12.5px", color: "#7484AE", letterSpacing: ".4px"}}>
            Documents re-checked
          </div>
        </div>
        <div>
          <div style={{fontSize: "30px", fontWeight: "800", color: "#02095B", letterSpacing: "-.5px"}}>
            Instant
          </div>
          <div style={{fontSize: "12.5px", color: "#7484AE", letterSpacing: ".4px"}}>
            Removal on breach
          </div>
        </div>
      </div>
    </div>
    <div style={{position: "relative", height: "340px", borderRadius: "16px", overflow: "hidden", background: "#02095B"}}>
      <ImageSlot id="vet-renewal" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" fit="cover" placeholder="" />
      <div style={{position: "absolute", inset: "0", background: "linear-gradient(160deg,rgba(2,9,91,.15),rgba(2,9,91,.45))"}}></div>
    </div>
  </div>
</section>
<section className="pad-x" style={{background: "#02095B", paddingTop: "56px", paddingBottom: "56px", textAlign: "center"}}>
  <h2 className="sec-h2" style={{margin: "0", color: "#FFFFFF", fontWeight: "700", letterSpacing: "-.4px"}}>
    Vetted experts, ready when you are
  </h2>
  <p style={{margin: "14px auto 0", color: "#CAD4F2", fontSize: "15px", lineHeight: "1.6", maxWidth: "520px"}}>
    Browse professionals who&apos;ve earned their tier — or apply to join the standard.
  </p>
  <div style={{display: "flex", gap: "14px", justifyContent: "center", marginTop: "26px", flexWrap: "wrap"}}>
    <button className="opp-btn" onClick={goDirectory} style={{background: "#1A2CC3", color: "#FFFFFF", padding: "14px 26px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "600", letterSpacing: ".4px"}}>
      Find an Expert
    </button>
    <button className="opp-btn opp-ghost" onClick={goBeExpert} style={{background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: "13px 26px", borderRadius: "8px", fontSize: "14px", fontWeight: "600", letterSpacing: ".4px"}}>
      Apply for vetting
    </button>
  </div>
</section>
    </div>
  );
}
