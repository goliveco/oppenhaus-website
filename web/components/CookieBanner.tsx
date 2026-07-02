"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CookieBanner() {
  // null = not yet checked (render nothing to avoid a hydration flash); true/false = known consent state.
  const [ok, setOk] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    // One-time read of an external store (localStorage) on mount.
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOk(localStorage.getItem("opp_cookies") === "1");
    } catch {
      setOk(false);
    }
  }, []);

  function accept() {
    try { localStorage.setItem("opp_cookies", "1"); } catch {}
    setOk(true);
  }

  if (ok !== false) return null;

  return (
    <div className="cookie-bar" style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 70, background: "#02095B", borderTop: "1px solid #1E2A78", boxShadow: "0 -8px 30px rgba(2,9,91,.28)" }}>
      <div className="pad-x cookie-inner" style={{ maxWidth: 1240, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 22, paddingTop: 16, paddingBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 40, height: 40, flex: "none", borderRadius: 10, background: "rgba(165,215,252,.14)", display: "flex", alignItems: "center", justifyContent: "center", color: "#A5D7FC" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><circle cx="9" cy="10" r="1" /><circle cx="14" cy="9" r="1" /><circle cx="15" cy="14" r="1" /><circle cx="10" cy="15" r="1" /></svg>
          </div>
          <p style={{ margin: 0, fontSize: "13.5px", color: "#CAD4F2", lineHeight: 1.55, maxWidth: 720 }}>
            We use cookies to run the platform, remember your preferences and understand how the directory is used. See our{" "}
            <span className="opp-link" onClick={() => router.push("/legal/privacy")} style={{ color: "#A5D7FC", fontWeight: 600, textDecoration: "underline" }}>Privacy Policy</span> for details.
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
          <button className="opp-btn" onClick={accept} style={{ background: "transparent", color: "#CAD4F2", border: "1px solid #3A4AB8", padding: "11px 18px", borderRadius: 8, fontSize: "13.5px", fontWeight: 600 }}>Essential only</button>
          <button className="opp-btn" onClick={accept} style={{ padding: "11px 22px", borderRadius: 8, fontSize: "13.5px", fontWeight: 700 }}>Accept all</button>
        </div>
      </div>
    </div>
  );
}
