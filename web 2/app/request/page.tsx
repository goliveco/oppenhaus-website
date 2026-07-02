"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function RequestPage() {
  const router = useRouter();
  const goHome = () => router.push("/");

  const [form, setForm] = useState({ need: "", category: "Real Estate Lawyer", location: "Nairobi", property_type: "Land / plot", budget_stage: "Just exploring", vetting_level: "Preferred+", name: "", contact: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  // Saves the request to the database, then shows the confirmation.
  async function submitRequest() {
    setError(null);
    if (!form.need.trim() || !form.contact.trim()) {
      setError("Please describe what you need and add a way to reach you.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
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
<section className="req-layout" style={{minHeight: "calc(100vh - 70px)"}}>
  <div className="pad-x" style={{paddingTop: "48px", paddingBottom: "60px", background: "#F4F8FE"}}>
    <div style={{maxWidth: "560px", marginLeft: "auto", marginRight: "auto"}}>
      <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#1A2CC3", marginBottom: "14px"}}>
        <span className="opp-link" onClick={goHome} style={{color: "#1A2CC3"}}>
          Home
        </span>
        /
         Request an Expert
      </div>
      <h1 style={{margin: "0", fontSize: "clamp(26px,3.4vw,36px)", fontWeight: "600", color: "#0B1030", lineHeight: "1.1"}}>
        Tell us what you need
      </h1>
      <p style={{margin: "14px 0 0", fontSize: "15.5px", color: "#4B564F", lineHeight: "1.6"}}>
        Share a few details and the Oppenhaus team will match you with the right vetted experts — usually within one business day. It&apos;s free and there&apos;s no obligation.
      </p>
      <div style={{marginTop: "30px", display: "flex", flexDirection: "column", gap: "22px"}}>
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
            WHAT DO YOU NEED HELP WITH?
          </label>
          <textarea rows={3} value={form.need} onChange={set("need")} placeholder="e.g. I'm buying 2 acres in Kiambu and need a lawyer to verify the title and handle transfer." style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none", resize: "vertical"}}></textarea>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px"}}>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              EXPERT CATEGORY
            </label>
            <select value={form.category} onChange={set("category")} style={{width: "100%", marginTop: "8px", padding: "13px 12px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}}>
              <option>
                Real Estate Lawyer
              </option>
              <option>
                Valuer
              </option>
              <option>
                Surveyor
              </option>
              <option>
                Architect
              </option>
              <option>
                Quantity Surveyor
              </option>
              <option>
                Contractor
              </option>
              <option>
                Property Manager
              </option>
              <option>
                Not sure — advise me
              </option>
            </select>
          </div>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              LOCATION
            </label>
            <select value={form.location} onChange={set("location")} style={{width: "100%", marginTop: "8px", padding: "13px 12px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}}>
              <option>
                Nairobi
              </option>
              <option>
                Mombasa
              </option>
              <option>
                Kisumu
              </option>
              <option>
                Kiambu
              </option>
              <option>
                Nakuru
              </option>
              <option>
                Other / Diaspora
              </option>
            </select>
          </div>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px"}}>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              PROPERTY TYPE
            </label>
            <select value={form.property_type} onChange={set("property_type")} style={{width: "100%", marginTop: "8px", padding: "13px 12px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}}>
              <option>
                Land / plot
              </option>
              <option>
                Residential home
              </option>
              <option>
                Apartment
              </option>
              <option>
                Commercial
              </option>
              <option>
                Development project
              </option>
            </select>
          </div>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              BUDGET / PROJECT STAGE
            </label>
            <select value={form.budget_stage} onChange={set("budget_stage")} style={{width: "100%", marginTop: "8px", padding: "13px 12px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}}>
              <option>
                Just exploring
              </option>
              <option>
                Ready in 1–3 months
              </option>
              <option>
                Ready now
              </option>
              <option>
                Under KES 5M
              </option>
              <option>
                KES 5M – 20M
              </option>
              <option>
                Over KES 20M
              </option>
            </select>
          </div>
        </div>
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
            PREFERRED VETTING LEVEL
          </label>
          <div style={{display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "9px"}}>
            <span className="opp-chip" style={{border: "1px solid #C2D2E8", background: "#fff", color: "#3C4842", fontSize: "12.5px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
              Any
            </span>
            <span className="opp-chip" style={{border: "1px solid #C2D2E8", background: "#fff", color: "#3C4842", fontSize: "12.5px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
              Verified+
            </span>
            <span className="opp-chip" style={{border: "1px solid #02095B", background: "#02095B", color: "#F4F8FE", fontSize: "12.5px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
              Preferred+
            </span>
            <span className="opp-chip" style={{border: "1px solid #C2D2E8", background: "#fff", color: "#3C4842", fontSize: "12.5px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
              Strategic Partner
            </span>
          </div>
        </div>
        <div style={{height: "1px", background: "#D7E3F4", margin: "2px 0"}}></div>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px"}}>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              YOUR NAME
            </label>
            <input type="text" value={form.name} onChange={set("name")} placeholder="Jane Mwende" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}} />
          </div>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              EMAIL OR PHONE
            </label>
            <input type="text" value={form.contact} onChange={set("contact")} placeholder="+254 7…  /  jane@email.com" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}} />
          </div>
        </div>
        {error && (
          <div style={{background: "#FEF2F2", border: "1px solid #FECACA", color: "#B91C1C", borderRadius: 8, padding: "11px 14px", fontSize: "13.5px", lineHeight: 1.5}}>
            {error}
          </div>
        )}
        <button className="opp-btn" onClick={submitRequest} disabled={busy} style={{background: "#1A2CC3", color: "#FFFFFF", padding: "15px", borderRadius: "7px", fontSize: "15px", fontWeight: "600", letterSpacing: ".5px", marginTop: "4px", opacity: busy ? 0.6 : 1}}>
          Submit request
        </button>
        <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#7B857D", justifyContent: "center"}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#02095B" strokeWidth="2">
            <rect x="5" y="11" width="14" height="9" rx="2"></rect>
            <path d="M8 11V7a4 4 0 018 0v4"></path>
          </svg>
          Private 
          &
           secure. Oppenhaus stays the trusted middle layer.
        </div>
      </div>
    </div>
  </div>
  <div className="pad-x" style={{background: "#02095B", color: "#F4F8FE", paddingTop: "48px", paddingBottom: "60px", position: "relative", overflow: "hidden"}}>
    <div style={{position: "absolute", top: "0", right: "0", width: "60%", height: "100%", opacity: ".07", backgroundImage: "repeating-linear-gradient(135deg,#F4F8FE 0 1px,transparent 1px 26px)"}}></div>
    <div style={{position: "relative", maxWidth: "420px"}}>
      <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "3px", marginBottom: "18px"}}>
        WHY REQUEST THROUGH OPPENHAUS
      </div>
      <h2 style={{margin: "0", fontSize: "26px", fontWeight: "600", lineHeight: "1.2"}}>
        You stay protected at every step
      </h2>
      <div style={{marginTop: "30px", display: "flex", flexDirection: "column", gap: "24px"}}>
        <div style={{display: "flex", gap: "15px"}}>
          <div style={{width: "40px", height: "40px", border: "1.4px solid #1A2CC3", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#1A2CC3"}}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
              <path d="M9 12l2 2 4-4"></path>
            </svg>
          </div>
          <div>
            <div style={{fontWeight: "600", fontSize: "16px", color: "#F4F8FE"}}>
              Only vetted experts
            </div>
            <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.55", marginTop: "4px", fontWeight: "400"}}>
              Every introduction is to a professional who has passed our four-tier vetting standard.
            </div>
          </div>
        </div>
        <div style={{display: "flex", gap: "15px"}}>
          <div style={{width: "40px", height: "40px", border: "1.4px solid #1A2CC3", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#1A2CC3"}}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="M12 7v5l3 2"></path>
            </svg>
          </div>
          <div>
            <div style={{fontWeight: "600", fontSize: "16px", color: "#F4F8FE"}}>
              Matched within a day
            </div>
            <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.55", marginTop: "4px", fontWeight: "400"}}>
              A real person reviews your request and matches you to the best-fit experts — fast.
            </div>
          </div>
        </div>
        <div style={{display: "flex", gap: "15px"}}>
          <div style={{width: "40px", height: "40px", border: "1.4px solid #1A2CC3", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#1A2CC3"}}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"></path>
            </svg>
          </div>
          <div>
            <div style={{fontWeight: "600", fontSize: "16px", color: "#F4F8FE"}}>
              Always free to you
            </div>
            <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.55", marginTop: "4px", fontWeight: "400"}}>
              No fee, no obligation. Choose to proceed only when you&apos;re comfortable.
            </div>
          </div>
        </div>
      </div>
      <div style={{marginTop: "34px", background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "10px", padding: "20px 22px"}}>
        <div style={{fontSize: "13.5px", color: "#E8EFF8", lineHeight: "1.6", fontStyle: "italic"}}>
          &quot;I bought from Canada without flying home once. Oppenhaus matched me to a lawyer and surveyor who handled everything and kept me updated weekly.&quot;
        </div>
        <div style={{marginTop: "12px", fontSize: "12px", color: "#8E9BD0", letterSpacing: ".4px"}}>
          — Diaspora buyer · Toronto → Nairobi
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  );
}
