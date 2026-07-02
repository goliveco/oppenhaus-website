"use client";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const go = (path: string) => () => router.push(path);

  return (
    <footer style={{ background: "#03082E", color: "#CAD4F2" }}>
      <div className="sec-pad footer-grid" style={{ maxWidth: 1240, margin: "0 auto", paddingTop: 54, paddingBottom: 34 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-mark.png" alt="" style={{ height: 28, width: 28, display: "block" }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-wordmark-white.png" alt="Oppenhaus" style={{ height: 18, display: "block" }} />
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.6, color: "#8E9BD0", maxWidth: 280, fontWeight: 400 }}>The directory-first trust platform for real estate in Kenya and Africa — and the digital home of Oppenhaus Group.</p>
        </div>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "1.6px", color: "#1A2CC3", marginBottom: 14 }}>FIND EXPERTS</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, fontSize: "13.5px" }}>
            <span className="opp-link" onClick={go("/directory")}>Directory</span>
            <span className="opp-link" onClick={go("/directory")}>Lawyers</span>
            <span className="opp-link" onClick={go("/directory")}>Agents</span>
            <span className="opp-link" onClick={go("/directory")}>Valuers</span>
            <span className="opp-link" onClick={go("/directory")}>Surveyors</span>
            <span className="opp-link" onClick={go("/directory")}>Property Managers</span>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "1.6px", color: "#1A2CC3", marginBottom: 14 }}>OPPENHAUS GROUP</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, fontSize: "13.5px" }}>
            <span className="opp-link" onClick={go("/group")}>Group Overview</span>
            <span className="opp-link" onClick={go("/assets")}>Assets</span>
            <span className="opp-link" onClick={go("/group")}>Investment Philosophy</span>
            <span className="opp-link" onClick={go("/group")}>Long Game Vision</span>
            <span className="opp-link" onClick={go("/group")}>Media</span>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "1.6px", color: "#1A2CC3", marginBottom: 14 }}>RESOURCES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, fontSize: "13.5px" }}>
            <span className="opp-link" onClick={go("/knowledge-hub")}>Knowledge Hub</span>
            <span className="opp-link" onClick={go("/knowledge-hub")}>Guides</span>
            <span className="opp-link" onClick={go("/calculators")}>Calculators</span>
            <span className="opp-link" onClick={go("/vetting-standards")}>Vetting Standard</span>
            <span className="opp-link" onClick={go("/")}>Reports</span>
            <span className="opp-link" onClick={go("/")}>Newsletter</span>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "1.6px", color: "#1A2CC3", marginBottom: 14 }}>JOIN</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, fontSize: "13.5px" }}>
            <span className="opp-link" onClick={go("/request")}>Request an Expert</span>
            <span className="opp-link" onClick={go("/be-an-expert")}>Apply as Expert</span>
            <span className="opp-link" onClick={go("/group")}>Investor Interest</span>
            <span className="opp-link" onClick={go("/contact")}>Contact</span>
          </div>
        </div>
      </div>
      <div className="pad-x" style={{ borderTop: "1px solid #0E1660", maxWidth: 1240, margin: "0 auto", paddingTop: 20, paddingBottom: 30, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ fontSize: 12, color: "#7484AE", letterSpacing: ".4px" }}>© 2026 Oppenhaus. A long-game real estate ecosystem.</div>
        <div style={{ display: "flex", gap: 22, fontSize: 12, color: "#7484AE" }}>
          <span className="opp-link" onClick={go("/legal/terms")}>Terms of Use</span>
          <span className="opp-link" onClick={go("/legal/privacy")}>Privacy Policy</span>
          <span className="opp-link" onClick={go("/legal/expert-terms")}>Expert Participation Terms</span>
        </div>
      </div>
    </footer>
  );
}
