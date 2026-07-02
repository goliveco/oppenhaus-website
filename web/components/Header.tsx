"use client";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const NAV_LINK_STYLE: React.CSSProperties = { padding: "11px 0", fontSize: 17, letterSpacing: "1.4px", textTransform: "uppercase", color: "#F4F8FE", borderBottom: "1px solid rgba(255,255,255,.07)" };

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  function go(path: string) {
    setMenuOpen(false);
    router.push(path);
  }

  function goWhy() {
    setMenuOpen(false);
    if (pathname === "/") {
      const el = document.getElementById("why");
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    } else {
      router.push("/#why");
    }
  }

  return (
    <>
      {/* TOP UTILITY BAND */}
      <div className="util-band pad-x" style={{ background: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, minHeight: 40, paddingTop: 7, paddingBottom: 7 }}>
        <span className="util-slogan" style={{ color: "#02095B", fontSize: 10, fontWeight: 600, letterSpacing: ".4px" }}>Trusted real estate intelligence — for the long game.</span>
        <div style={{ display: "flex", alignItems: "center", gap: 18, height: 15, justifyContent: "flex-end", flexDirection: "row-reverse" }}>
          <span className="opp-link" onClick={() => go("/for-you")} style={{ color: "#02095B", fontSize: 10, fontWeight: 700, letterSpacing: ".5px", display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>My Dashboard
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 13, color: "#02095B" }}>
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="Facebook" className="opp-link" style={{ display: "flex", color: "#02095B" }} />
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="X" className="opp-link" style={{ display: "flex", color: "#02095B" }} />
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="LinkedIn" className="opp-link" style={{ display: "flex", color: "#02095B" }} />
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram" className="opp-link" style={{ display: "flex", color: "#02095B" }} />
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="TikTok" className="opp-link" style={{ display: "flex", color: "#02095B" }} />
          </div>
        </div>
      </div>

      {/* SHARED HEADER */}
      <header className="pad-x" style={{ position: "sticky", top: 0, zIndex: 50, background: "#02095B", color: "#F4F8FE", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, height: 74, borderBottom: "1px solid rgba(165,215,252,.18)" }}>
        <div className="opp-link" onClick={() => go("/")} style={{ display: "flex", alignItems: "center", gap: 11 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-wordmark-white.png" alt="Oppenhaus" style={{ height: 21, display: "block" }} />
        </div>
        <nav className="nav-links" style={{ gap: 30, fontSize: "12.5px", letterSpacing: "1.5px", textTransform: "uppercase", fontWeight: 600 }}>
          <span className="nav-item opp-link" onClick={goWhy}>Why Oppenhaus</span>
          <span className="nav-item opp-link" onClick={() => go("/directory")}>Certified Experts</span>
          <span className="nav-item opp-link" onClick={() => go("/directory")}>Categories</span>
          <span className="nav-item opp-link" onClick={() => go("/vetting-standards")}>Vetting Standards</span>
        </nav>
        <div className="header-ctas" style={{ alignItems: "center", gap: 14 }}>
          <button className="opp-btn opp-ghost" onClick={() => go("/be-an-expert")} style={{ background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: "10px 20px", borderRadius: 999, fontSize: 13, fontWeight: 600, letterSpacing: ".4px" }}>Be An Expert</button>
          <button className="opp-btn account-pill" onClick={() => go("/for-you")} style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 16px 6px 7px", borderRadius: 999, fontSize: 13, fontWeight: 700, letterSpacing: ".3px" }}>
            <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#02095B", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>
            </span>
            For You
          </button>
        </div>
        <button className="menu-btn opp-btn" onClick={() => setMenuOpen((v) => !v)} style={{ background: "transparent", color: "#F4F8FE", padding: 8, alignItems: "center" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
        </button>
      </header>

      {/* mobile menu */}
      {menuOpen && (
        <div className="pad-x" style={{ position: "sticky", top: 74, zIndex: 49, background: "#050D3A", borderBottom: "1px solid rgba(165,215,252,.18)", display: "flex", flexDirection: "column", paddingTop: 14, paddingBottom: 18, gap: 4 }}>
          <span className="opp-link" onClick={goWhy} style={NAV_LINK_STYLE}>Why Oppenhaus</span>
          <span className="opp-link" onClick={() => go("/directory")} style={NAV_LINK_STYLE}>Certified Experts</span>
          <span className="opp-link" onClick={() => go("/directory")} style={NAV_LINK_STYLE}>Categories</span>
          <span className="opp-link" onClick={() => go("/vetting-standards")} style={NAV_LINK_STYLE}>Vetting Standards</span>
          <button className="opp-btn opp-ghost" onClick={() => go("/be-an-expert")} style={{ marginTop: 10, background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: 13, borderRadius: 6, fontSize: 15, fontWeight: 600, letterSpacing: ".6px" }}>Be An Expert</button>
          <button className="opp-btn" onClick={() => go("/for-you")} style={{ marginTop: 8, background: "#1A2CC3", color: "#FFFFFF", padding: 13, borderRadius: 6, fontSize: 15, fontWeight: 600, letterSpacing: ".6px" }}>For You</button>
        </div>
      )}
    </>
  );
}
