"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";

// The prototype hardcodes a single expert profile (Achieng & Wachira Advocates) —
// every "View profile" / "Request introduction" link in the source resolves here
// regardless of which expert card was clicked. Preserved as-is rather than inventing
// per-expert profile content that was never designed.
export default function ExpertProfilePage() {
  const router = useRouter();
  const goHome = () => router.push("/");
  const goDirectory = () => router.push("/directory");
  const goVetting = () => router.push("/vetting-standards");
  const goRequest = () => router.push("/request");

  const [form, setForm] = useState({ name: "", contact: "", need: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  // Saves the introduction request (attributed to this expert's category).
  async function submitRequest() {
    setError(null);
    if (!form.need.trim() || !form.contact.trim()) {
      setError("Please add what you need and a way to reach you.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, category: "Real Estate Lawyers", location: "Nairobi" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      router.push("/request/sent");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Submission failed — please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="pg">
<section style={{position: "relative", background: "#02095B", overflow: "hidden"}}>
  <ImageSlot id="profile-cover" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
  <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(2,9,91,.90),rgba(3,8,46,.96))"}}></div>
  <div className="pad-x" style={{position: "relative", maxWidth: "1180px", margin: "0 auto", paddingTop: "24px", paddingBottom: "36px"}}>
    <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#8E9BD0", marginBottom: "22px"}}>
      <span className="opp-link" onClick={goHome} style={{color: "#8E9BD0"}}>
        Home
      </span>
      /
      <span className="opp-link" onClick={goDirectory} style={{color: "#8E9BD0"}}>
        Directory
      </span>
      /
      <span style={{color: "#CAD4F2"}}>
        Real Estate Lawyers
      </span>
    </div>
    <div style={{display: "flex", gap: "24px", alignItems: "flex-start", flexWrap: "wrap"}}>
      <div style={{width: "88px", height: "88px", borderRadius: "50%", background: "#03082E", border: "2px solid #1A2CC3", color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "30px", flex: "none"}}>
        AW
      </div>
      <div style={{flex: "1", minWidth: "260px"}}>
        <div style={{display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap"}}>
          <h1 style={{margin: "0", color: "#F4F8FE", fontSize: "clamp(24px,3vw,34px)", fontWeight: "600"}}>
            Achieng 
            &
             Wachira Advocates
          </h1>
          <span style={{display: "inline-flex", alignItems: "center", gap: "6px", background: "#1A2CC3", color: "#FFFFFF", fontSize: "12px", fontWeight: "600", letterSpacing: ".4px", padding: "6px 12px", borderRadius: "20px"}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
              <path d="M9 12l2 2 4-4"></path>
            </svg>
            Oppenhaus Preferred Expert
          </span>
        </div>
        <div style={{display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "14px", color: "#CAD4F2", fontSize: "14px"}}>
          <span style={{display: "flex", alignItems: "center", gap: "7px"}}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="1.8">
              <rect x="4" y="7" width="16" height="13" rx="2"></rect>
              <path d="M9 7V5a3 3 0 016 0v2"></path>
            </svg>
            Real Estate Lawyers
          </span>
          <span style={{display: "flex", alignItems: "center", gap: "7px"}}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="1.8">
              <path d="M12 21s7-5.7 7-11a7 7 0 10-14 0c0 5.3 7 11 7 11z"></path>
              <circle cx="12" cy="10" r="2.5"></circle>
            </svg>
            Nairobi · Westlands
          </span>
          <span style={{display: "flex", alignItems: "center", gap: "7px"}}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="M12 7v5l3 2"></path>
            </svg>
            18 years experience
          </span>
        </div>
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
        <button className="opp-btn" onClick={goRequest} style={{background: "#1A2CC3", color: "#FFFFFF", padding: "13px 26px", borderRadius: "5px", fontSize: "14px", fontWeight: "600", letterSpacing: ".5px"}}>
          Request introduction
        </button>
        <button className="opp-btn opp-ghost" style={{background: "transparent", color: "#F4F8FE", border: "1px solid #2E3C9C", padding: "12px 26px", borderRadius: "5px", fontSize: "13.5px", fontWeight: "500", letterSpacing: ".4px"}}>
          Save expert
        </button>
      </div>
    </div>
  </div>
</section>
<section className="sec-pad prof-layout" style={{maxWidth: "1180px", margin: "0 auto", paddingTop: "46px", paddingBottom: "60px"}}>
  <div style={{display: "flex", flexDirection: "column", gap: "36px"}}>
    <div>
      <h2 style={{margin: "0 0 14px", fontSize: "21px", fontWeight: "600", color: "#0B1030"}}>
        About the firm
      </h2>
      <p style={{margin: "0", fontSize: "15px", lineHeight: "1.7", color: "#42504A"}}>
        Achieng 
        &
         Wachira Advocates is a Nairobi-based real estate and conveyancing practice with 18 years guiding individuals, families and diaspora clients through safe property transactions. The firm is known for meticulous land due diligence and protecting buyers from title fraud and irregular dealings.
      </p>
    </div>
    <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "14px"}}>
      <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "9px", padding: "18px 20px"}}>
        <div style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", marginBottom: "8px"}}>
          SERVICE AREAS
        </div>
        <div style={{fontSize: "14px", color: "#3C4842", lineHeight: "1.6"}}>
          Nairobi · Kiambu · Machakos · Coast region · Diaspora clients worldwide
        </div>
      </div>
      <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "9px", padding: "18px 20px"}}>
        <div style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", marginBottom: "8px"}}>
          IDEAL CLIENT
        </div>
        <div style={{fontSize: "14px", color: "#3C4842", lineHeight: "1.6"}}>
          Diaspora buyers, families purchasing land, and first-time buyers needing protection.
        </div>
      </div>
    </div>
    <div>
      <h2 style={{margin: "0 0 14px", fontSize: "21px", fontWeight: "600", color: "#0B1030"}}>
        Specialization
      </h2>
      <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
        <span style={{background: "#EAF1FB", color: "#3C4842", fontSize: "13px", padding: "7px 13px", borderRadius: "5px"}}>
          Land due diligence
        </span>
        <span style={{background: "#EAF1FB", color: "#3C4842", fontSize: "13px", padding: "7px 13px", borderRadius: "5px"}}>
          Diaspora transactions
        </span>
        <span style={{background: "#EAF1FB", color: "#3C4842", fontSize: "13px", padding: "7px 13px", borderRadius: "5px"}}>
          Conveyancing
        </span>
        <span style={{background: "#EAF1FB", color: "#3C4842", fontSize: "13px", padding: "7px 13px", borderRadius: "5px"}}>
          Title transfers
        </span>
        <span style={{background: "#EAF1FB", color: "#3C4842", fontSize: "13px", padding: "7px 13px", borderRadius: "5px"}}>
          Succession 
          &
           estates
        </span>
      </div>
    </div>
    <div>
      <h2 style={{margin: "0 0 16px", fontSize: "21px", fontWeight: "600", color: "#0B1030"}}>
        Services offered
      </h2>
      <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "1px", background: "#D7E3F4", border: "1px solid #D7E3F4", borderRadius: "9px", overflow: "hidden"}}>
        <div style={{background: "#fff", padding: "18px 20px"}}>
          <div style={{fontWeight: "600", fontSize: "15px", color: "#0B1030"}}>
            Pre-purchase due diligence
          </div>
          <div style={{fontSize: "13px", color: "#5C665F", marginTop: "5px", lineHeight: "1.5"}}>
            Official searches, encumbrance checks and seller verification.
          </div>
        </div>
        <div style={{background: "#fff", padding: "18px 20px"}}>
          <div style={{fontWeight: "600", fontSize: "15px", color: "#0B1030"}}>
            Sale 
            &
             transfer
          </div>
          <div style={{fontSize: "13px", color: "#5C665F", marginTop: "5px", lineHeight: "1.5"}}>
            Drafting, stamping, registration and handover.
          </div>
        </div>
        <div style={{background: "#fff", padding: "18px 20px"}}>
          <div style={{fontWeight: "600", fontSize: "15px", color: "#0B1030"}}>
            Diaspora representation
          </div>
          <div style={{fontSize: "13px", color: "#5C665F", marginTop: "5px", lineHeight: "1.5"}}>
            Power of attorney, remote signing and progress reporting.
          </div>
        </div>
        <div style={{background: "#fff", padding: "18px 20px"}}>
          <div style={{fontWeight: "600", fontSize: "15px", color: "#0B1030"}}>
            Dispute resolution
          </div>
          <div style={{fontSize: "13px", color: "#5C665F", marginTop: "5px", lineHeight: "1.5"}}>
            Boundary, fraud and succession disputes.
          </div>
        </div>
      </div>
    </div>
    <div>
      <h2 style={{margin: "0 0 16px", fontSize: "21px", fontWeight: "600", color: "#0B1030"}}>
        Vetting tier
      </h2>
      <div style={{background: "#02095B", borderRadius: "14px", padding: "26px 28px", color: "#F4F8FE"}}>
        <div style={{display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: "8px"}}>
          <div style={{fontSize: "18px", fontWeight: "700", color: "#fff"}}>
            Oppenhaus Preferred Expert
          </div>
          <div style={{fontSize: "12px", letterSpacing: "1px", color: "#A5D7FC"}}>
            TIER 3 OF 4
          </div>
        </div>
        <div style={{display: "flex", gap: "8px", marginTop: "18px"}}>
          <div style={{flex: "1", height: "7px", borderRadius: "4px", background: "#A5D7FC"}}></div>
          <div style={{flex: "1", height: "7px", borderRadius: "4px", background: "#A5D7FC"}}></div>
          <div style={{flex: "1", height: "7px", borderRadius: "4px", background: "#A5D7FC"}}></div>
          <div style={{flex: "1", height: "7px", borderRadius: "4px", background: "#1E2A78"}}></div>
        </div>
        <div style={{display: "flex", justifyContent: "space-between", marginTop: "12px", gap: "6px"}}>
          <span style={{fontSize: "11px", color: "#8E9BD0", flex: "1"}}>
            Verified
          </span>
          <span style={{fontSize: "11px", color: "#8E9BD0", flex: "1", textAlign: "center"}}>
            Vetted
          </span>
          <span style={{fontSize: "11px", color: "#A5D7FC", fontWeight: "600", flex: "1", textAlign: "center"}}>
            Preferred
          </span>
          <span style={{fontSize: "11px", color: "#8E9BD0", flex: "1", textAlign: "right"}}>
            Strategic
          </span>
        </div>
        <p style={{margin: "18px 0 0", fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.6"}}>
          Consistently strong outcomes across many Oppenhaus clients, with an excellent conduct record — our recommended choice in this category. 
          <span className="opp-link" onClick={goVetting} style={{color: "#A5D7FC", fontWeight: "600"}}>
            How tiers work →
          </span>
        </p>
      </div>
    </div>
    <div>
      <h2 style={{margin: "0 0 16px", fontSize: "21px", fontWeight: "600", color: "#0B1030"}}>
        Verification checklist
      </h2>
      <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "9px", padding: "8px 20px"}}>
        <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "13px 0", borderBottom: "1px solid #E8EFF8"}}>
          <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#02095B", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.6">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
          </span>
          <span style={{fontSize: "14px", color: "#3C4842"}}>
            LSK practising certificate confirmed
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "13px 0", borderBottom: "1px solid #E8EFF8"}}>
          <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#02095B", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.6">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
          </span>
          <span style={{fontSize: "14px", color: "#3C4842"}}>
            Firm registration 
            &
             KRA PIN verified
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "13px 0", borderBottom: "1px solid #E8EFF8"}}>
          <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#02095B", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.6">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
          </span>
          <span style={{fontSize: "14px", color: "#3C4842"}}>
            Professional indemnity insurance in place
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "13px 0", borderBottom: "1px solid #E8EFF8"}}>
          <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#02095B", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.6">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
          </span>
          <span style={{fontSize: "14px", color: "#3C4842"}}>
            Clean conduct record with the Law Society
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "13px 0"}}>
          <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#02095B", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.6">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
          </span>
          <span style={{fontSize: "14px", color: "#3C4842"}}>
            Client references checked (6 of 6)
          </span>
        </div>
      </div>
    </div>
    <div>
      <h2 style={{margin: "0 0 16px", fontSize: "21px", fontWeight: "600", color: "#0B1030"}}>
        Track record
      </h2>
      <div className="trust-strip" style={{background: "#EAF1FB", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "24px 26px"}}>
        <div>
          <div style={{color: "#02095B", fontSize: "26px", fontWeight: "700"}}>
            640+
          </div>
          <div style={{color: "#7B857D", fontSize: "12px", letterSpacing: ".6px", marginTop: "2px"}}>
            Transactions closed
          </div>
        </div>
        <div>
          <div style={{color: "#02095B", fontSize: "26px", fontWeight: "700"}}>
            KES 9.2B
          </div>
          <div style={{color: "#7B857D", fontSize: "12px", letterSpacing: ".6px", marginTop: "2px"}}>
            Value handled
          </div>
        </div>
        <div>
          <div style={{color: "#02095B", fontSize: "26px", fontWeight: "700"}}>
            0
          </div>
          <div style={{color: "#7B857D", fontSize: "12px", letterSpacing: ".6px", marginTop: "2px"}}>
            Fraud losses to clients
          </div>
        </div>
        <div>
          <div style={{color: "#02095B", fontSize: "26px", fontWeight: "700"}}>
            4.9/5
          </div>
          <div style={{color: "#7B857D", fontSize: "12px", letterSpacing: ".6px", marginTop: "2px"}}>
            Client rating
          </div>
        </div>
      </div>
    </div>
    <div>
      <h2 style={{margin: "0 0 14px", fontSize: "21px", fontWeight: "600", color: "#0B1030"}}>
        Oppenhaus review notes
      </h2>
      <div style={{background: "#03082E", borderRadius: "10px", borderLeft: "3px solid #1A2CC3", padding: "24px 26px"}}>
        <p style={{margin: "0", fontSize: "15px", lineHeight: "1.7", color: "#E8EFF8", fontStyle: "italic"}}>
          &quot;One of the most thorough conveyancing practices we have vetted. Their diaspora process is exemplary — clear reporting, no shortcuts on searches, and a consistent record of catching title irregularities before money changes hands. A firm we trust with our own clients.&quot;
        </p>
        <div style={{marginTop: "16px", display: "flex", alignItems: "center", gap: "9px", color: "#8E9BD0", fontSize: "12.5px", letterSpacing: ".4px"}}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="1.8">
            <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
          Oppenhaus Standards Panel · Reviewed March 2026
        </div>
      </div>
    </div>
    <div>
      <h2 style={{margin: "0 0 16px", fontSize: "21px", fontWeight: "600", color: "#0B1030"}}>
        Related experts
      </h2>
      <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: "14px"}}>
        <div className="opp-card" onClick={goDirectory} style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "9px", padding: "18px", cursor: "pointer"}}>
          <div style={{display: "flex", gap: "11px", alignItems: "center"}}>
            <div style={{width: "42px", height: "42px", borderRadius: "50%", background: "#0A1450", color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", flex: "none"}}>
              KV
            </div>
            <div>
              <div style={{fontSize: "14px", fontWeight: "600", color: "#0B1030", lineHeight: "1.2"}}>
                Kiprono Valuers Ltd
              </div>
              <div style={{fontSize: "11.5px", color: "#7B857D", marginTop: "2px"}}>
                Valuers · Nairobi
              </div>
            </div>
          </div>
          <span style={{display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "12px", background: "#03082E", color: "#A5D7FC", fontSize: "10px", fontWeight: "600", padding: "3px 8px", borderRadius: "16px"}}>
            Strategic Partner
          </span>
        </div>
        <div className="opp-card" onClick={goDirectory} style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "9px", padding: "18px", cursor: "pointer"}}>
          <div style={{display: "flex", gap: "11px", alignItems: "center"}}>
            <div style={{width: "42px", height: "42px", borderRadius: "50%", background: "#02095B", color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", flex: "none"}}>
              MA
            </div>
            <div>
              <div style={{fontSize: "14px", fontWeight: "600", color: "#0B1030", lineHeight: "1.2"}}>
                Mwangi 
                &
                 Associates
              </div>
              <div style={{fontSize: "11.5px", color: "#7B857D", marginTop: "2px"}}>
                Surveyors · Kiambu
              </div>
            </div>
          </div>
          <span style={{display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "12px", background: "#02095B", color: "#DCE7FB", fontSize: "10px", fontWeight: "600", padding: "3px 8px", borderRadius: "16px"}}>
            Vetted
          </span>
        </div>
        <div className="opp-card" onClick={goDirectory} style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "9px", padding: "18px", cursor: "pointer"}}>
          <div style={{display: "flex", gap: "11px", alignItems: "center"}}>
            <div style={{width: "42px", height: "42px", borderRadius: "50%", background: "#1D2522", color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", flex: "none"}}>
              SF
            </div>
            <div>
              <div style={{fontSize: "14px", fontWeight: "600", color: "#0B1030", lineHeight: "1.2"}}>
                Sunda Finance
              </div>
              <div style={{fontSize: "11.5px", color: "#7B857D", marginTop: "2px"}}>
                Finance · Nairobi
              </div>
            </div>
          </div>
          <span style={{display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "12px", background: "#DCE7FB", color: "#02095B", fontSize: "10px", fontWeight: "600", padding: "3px 8px", borderRadius: "16px"}}>
            Verified
          </span>
        </div>
      </div>
    </div>
  </div>
  <aside style={{position: "sticky", top: "96px"}}>
    <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", padding: "26px 24px", boxShadow: "0 18px 40px rgba(2,9,91,.10)"}}>
      <h3 style={{margin: "0 0 6px", fontSize: "19px", fontWeight: "600", color: "#0B1030"}}>
        Request an introduction
      </h3>
      <p style={{margin: "0 0 18px", fontSize: "13px", color: "#7B857D", lineHeight: "1.5"}}>
        Oppenhaus introduces you directly. No fee, no obligation.
      </p>
      <div style={{display: "flex", flexDirection: "column", gap: "13px"}}>
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1px", color: "#1A2CC3", fontWeight: "600"}}>
            YOUR NAME
          </label>
          <input type="text" value={form.name} onChange={set("name")} placeholder="Jane Mwende" style={{width: "100%", marginTop: "6px", padding: "11px 13px", border: "1px solid #C2D2E8", borderRadius: "6px", fontSize: "14px", color: "#1D2522", background: "#F5F9FE", outline: "none"}} />
        </div>
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1px", color: "#1A2CC3", fontWeight: "600"}}>
            EMAIL OR PHONE
          </label>
          <input type="text" value={form.contact} onChange={set("contact")} placeholder="jane@email.com" style={{width: "100%", marginTop: "6px", padding: "11px 13px", border: "1px solid #C2D2E8", borderRadius: "6px", fontSize: "14px", color: "#1D2522", background: "#F5F9FE", outline: "none"}} />
        </div>
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1px", color: "#1A2CC3", fontWeight: "600"}}>
            WHAT DO YOU NEED?
          </label>
          <textarea rows={3} value={form.need} onChange={set("need")} placeholder="Verifying a title before buying 2 acres in Kiambu…" style={{width: "100%", marginTop: "6px", padding: "11px 13px", border: "1px solid #C2D2E8", borderRadius: "6px", fontSize: "14px", color: "#1D2522", background: "#F5F9FE", outline: "none", resize: "vertical"}}></textarea>
        </div>
        {error && (
          <div style={{background: "#FEF2F2", border: "1px solid #FECACA", color: "#B91C1C", borderRadius: 8, padding: "10px 13px", fontSize: "12.5px", lineHeight: 1.5}}>
            {error}
          </div>
        )}
        <button className="opp-btn" onClick={submitRequest} disabled={busy} style={{background: "#1A2CC3", color: "#FFFFFF", padding: "13px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", letterSpacing: ".5px", opacity: busy ? 0.6 : 1}}>
          {busy ? "Sending…" : "Send request"}
        </button>
        <div style={{display: "flex", alignItems: "center", gap: "7px", fontSize: "11.5px", color: "#7B857D", justifyContent: "center"}}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#02095B" strokeWidth="2">
            <rect x="5" y="11" width="14" height="9" rx="2"></rect>
            <path d="M8 11V7a4 4 0 018 0v4"></path>
          </svg>
          Your details stay private with Oppenhaus
        </div>
      </div>
    </div>
  </aside>
</section>
    </div>
  );
}
