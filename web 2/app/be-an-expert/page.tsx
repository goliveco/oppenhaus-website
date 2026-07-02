"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function BeAnExpertPage() {
  const router = useRouter();
  const goHome = () => router.push("/");

  const [form, setForm] = useState({ full_name: "", firm: "", category: "Real Estate Lawyer", location: "Nairobi", years_experience: "", contact: "", specializations: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  // Saves the application to the database, then shows the confirmation tracker.
  async function submitApplication() {
    setError(null);
    if (!form.full_name.trim() || !form.contact.trim()) {
      setError("Please fill in your name and a way to contact you.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      router.push("/be-an-expert/submitted");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Submission failed — please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="pg">
<section style={{position: "relative", background: "#02095B", color: "#F4F8FE", overflow: "hidden"}}>
  <div style={{position: "absolute", inset: "0", background: "radial-gradient(120% 90% at 85% 0%,rgba(26,44,195,.4),transparent 55%)"}}></div>
  <div style={{position: "absolute", inset: "0", opacity: ".05", backgroundImage: "repeating-linear-gradient(135deg,#A5D7FC 0 1px,transparent 1px 30px)"}}></div>
  <div className="hero-pad" style={{position: "relative", maxWidth: "1180px", margin: "0 auto", paddingTop: "60px", paddingBottom: "60px"}}>
    <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#8E9BD0", marginBottom: "18px"}}>
      <span className="opp-link" onClick={goHome} style={{color: "#8E9BD0"}}>
        Home
      </span>
      /
      <span style={{color: "#CAD4F2"}}>
        Be An Expert
      </span>
    </div>
    <div style={{display: "inline-flex", alignItems: "center", gap: "9px", color: "#A5D7FC", fontSize: "12px", letterSpacing: "2.6px", marginBottom: "18px"}}>
      <span style={{width: "26px", height: "1px", background: "#1A2CC3"}}></span>
      JOIN THE VETTED DIRECTORY
    </div>
    <h1 className="hero-h1" style={{margin: "0", color: "#FFFFFF", fontWeight: "700", lineHeight: "1.02", letterSpacing: "-.5px", maxWidth: "760px"}}>
      Get listed where serious clients are looking.
    </h1>
    <p style={{margin: "20px 0 0", color: "#CAD4F2", fontSize: "clamp(15px,1.7vw,18px)", lineHeight: "1.55", maxWidth: "620px", fontWeight: "400"}}>
      Pass Oppenhaus vetting, earn your trust badge, and reach ready clients — locally and from the diaspora — actively searching for someone like you.
    </p>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
  <div className="split-2" style={{alignItems: "start"}}>
    <div style={{background: "#02095B", color: "#F4F8FE", borderRadius: "16px", padding: "34px 34px", boxShadow: "0 24px 60px rgba(2,9,91,.18)"}}>
      <div style={{display: "inline-flex", alignItems: "center", gap: "7px", background: "rgba(165,215,252,.14)", color: "#A5D7FC", fontSize: "11px", fontWeight: "600", letterSpacing: "1.5px", padding: "6px 12px", borderRadius: "20px"}}>
        EXPERT LISTING
      </div>
      <div style={{display: "flex", alignItems: "baseline", gap: "8px", margin: "20px 0 4px"}}>
        <span style={{fontSize: "48px", fontWeight: "700", color: "#FFFFFF"}}>
          $23.99
        </span>
        <span style={{fontSize: "16px", color: "#9FB0E0"}}>
          / month
        </span>
      </div>
      <div style={{fontSize: "13px", color: "#8E9BD0", letterSpacing: ".3px"}}>
        Billed monthly · Cancel anytime
      </div>
      <div style={{height: "1px", background: "rgba(165,215,252,.16)", margin: "24px 0"}}></div>
      <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
        <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4" style={{flex: "none", marginTop: "1px"}}>
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          <span style={{fontSize: "14.5px", color: "#E7EEFB"}}>
            Verified profile with your Oppenhaus trust badge
          </span>
        </div>
        <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4" style={{flex: "none", marginTop: "1px"}}>
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          <span style={{fontSize: "14.5px", color: "#E7EEFB"}}>
            Appear in directory search 
            &
             category pages
          </span>
        </div>
        <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4" style={{flex: "none", marginTop: "1px"}}>
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          <span style={{fontSize: "14.5px", color: "#E7EEFB"}}>
            Receive direct client introductions
          </span>
        </div>
        <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4" style={{flex: "none", marginTop: "1px"}}>
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          <span style={{fontSize: "14.5px", color: "#E7EEFB"}}>
            Specializations, service areas 
            &
             track record
          </span>
        </div>
        <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4" style={{flex: "none", marginTop: "1px"}}>
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          <span style={{fontSize: "14.5px", color: "#E7EEFB"}}>
            Eligible for Preferred 
            &
             Strategic Partner tiers
          </span>
        </div>
      </div>
      <div style={{marginTop: "24px", background: "rgba(165,215,252,.08)", border: "1px solid rgba(165,215,252,.16)", borderRadius: "10px", padding: "14px 16px", fontSize: "13px", color: "#CAD4F2", lineHeight: "1.5"}}>
        One-time vetting review before you go live. No listing fee until you&apos;re approved.
      </div>
    </div>
    <div>
      <h2 style={{margin: "0 0 6px", fontSize: "22px", fontWeight: "600", color: "#0B1030"}}>
        Apply for vetting
      </h2>
      <p style={{margin: "0 0 22px", fontSize: "14.5px", color: "#4B564F", lineHeight: "1.6"}}>
        Tell us about your practice. Our standards panel reviews every application before listing.
      </p>
      <div style={{display: "flex", flexDirection: "column", gap: "18px"}}>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px"}}>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              YOUR NAME
            </label>
            <input type="text" value={form.full_name} onChange={set("full_name")} placeholder="Jane Mwende" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}} />
          </div>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              FIRM / PRACTICE
            </label>
            <input type="text" value={form.firm} onChange={set("firm")} placeholder="Mwende & Co. Advocates" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}} />
          </div>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px"}}>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              CATEGORY
            </label>
            <select value={form.category} onChange={set("category")} style={{width: "100%", marginTop: "8px", padding: "13px 12px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}}>
              <option>
                Real Estate Lawyer
              </option>
              <option>
                Real Estate Agent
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
                Mortgage 
                &
                 Finance Advisor
              </option>
              <option>
                Tax Advisor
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
                Other
              </option>
            </select>
          </div>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px"}}>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              YEARS OF EXPERIENCE
            </label>
            <input type="text" value={form.years_experience} onChange={set("years_experience")} placeholder="e.g. 12" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}} />
          </div>
          <div>
            <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
              EMAIL OR PHONE
            </label>
            <input type="text" value={form.contact} onChange={set("contact")} placeholder="+254 7…" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}} />
          </div>
        </div>
        <div>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "600"}}>
            SPECIALIZATIONS
          </label>
          <input type="text" value={form.specializations} onChange={set("specializations")} placeholder="Land due diligence, diaspora transactions…" style={{width: "100%", marginTop: "8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "7px", fontSize: "14.5px", color: "#1D2522", background: "#fff", outline: "none"}} />
        </div>
        {error && (
          <div style={{background: "#FEF2F2", border: "1px solid #FECACA", color: "#B91C1C", borderRadius: 8, padding: "11px 14px", fontSize: "13.5px", lineHeight: 1.5}}>
            {error}
          </div>
        )}
        <button className="opp-btn" onClick={submitApplication} disabled={busy} style={{background: "#1A2CC3", color: "#FFFFFF", padding: "15px", borderRadius: "8px", fontSize: "15px", fontWeight: "600", letterSpacing: ".4px", opacity: busy ? 0.6 : 1}}>
          {busy ? "Submitting…" : "Submit application — $23.99/mo when approved"}
        </button>
        <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#7B857D", justifyContent: "center"}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2">
            <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
          You&apos;re only billed after passing vetting.
        </div>
      </div>
    </div>
  </div>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4"}}>
  <div className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
    <div style={{textAlign: "center", maxWidth: "600px", margin: "0 auto 36px"}}>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "10px"}}>
        HOW LISTING WORKS
      </div>
      <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px"}}>
        From application to listed
      </h2>
    </div>
    <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "1px", background: "#D7E3F4", border: "1px solid #D7E3F4", borderRadius: "10px", overflow: "hidden"}}>
      <div style={{background: "#fff", padding: "26px 24px"}}>
        <div style={{color: "#1A2CC3", fontSize: "13px", fontWeight: "700", letterSpacing: "1px"}}>
          01
        </div>
        <div style={{fontSize: "16px", fontWeight: "600", color: "#0B1030", marginTop: "10px"}}>
          Apply
        </div>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.55", margin: "7px 0 0"}}>
          Submit your practice details and documents.
        </p>
      </div>
      <div style={{background: "#fff", padding: "26px 24px"}}>
        <div style={{color: "#1A2CC3", fontSize: "13px", fontWeight: "700", letterSpacing: "1px"}}>
          02
        </div>
        <div style={{fontSize: "16px", fontWeight: "600", color: "#0B1030", marginTop: "10px"}}>
          Get vetted
        </div>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.55", margin: "7px 0 0"}}>
          We verify licences, registrations and references.
        </p>
      </div>
      <div style={{background: "#fff", padding: "26px 24px"}}>
        <div style={{color: "#1A2CC3", fontSize: "13px", fontWeight: "700", letterSpacing: "1px"}}>
          03
        </div>
        <div style={{fontSize: "16px", fontWeight: "600", color: "#0B1030", marginTop: "10px"}}>
          Go live
        </div>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.55", margin: "7px 0 0"}}>
          Activate your $23.99/mo listing and appear in search.
        </p>
      </div>
      <div style={{background: "#fff", padding: "26px 24px"}}>
        <div style={{color: "#1A2CC3", fontSize: "13px", fontWeight: "700", letterSpacing: "1px"}}>
          04
        </div>
        <div style={{fontSize: "16px", fontWeight: "600", color: "#0B1030", marginTop: "10px"}}>
          Receive clients
        </div>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.55", margin: "7px 0 0"}}>
          Get matched introductions from serious buyers.
        </p>
      </div>
    </div>
  </div>
</section>
    </div>
  );
}
