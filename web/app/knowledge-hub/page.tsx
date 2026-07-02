"use client";
import React from "react";
import { useRouter } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";
import SearchPill from "@/components/SearchPill";
import { GUIDES, FEATURED_ARTICLE_SLUG } from "@/lib/data";

export default function KnowledgeHubPage() {
  const router = useRouter();
  const goHome = () => router.push("/");
  const goArticle = () => router.push(`/knowledge-hub/${FEATURED_ARTICLE_SLUG}`);
  const guides = GUIDES.map((g) => ({ ...g }));

  return (
    <div className="pg">
<section style={{position: "relative", background: "#02095B", color: "#F4F8FE", overflow: "hidden"}}>
  <div style={{position: "absolute", inset: "0", background: "radial-gradient(120% 90% at 80% 0%,rgba(26,44,195,.4),transparent 55%)"}}></div>
  <div className="hero-pad" style={{position: "relative", maxWidth: "1180px", margin: "0 auto", paddingTop: "48px", paddingBottom: "48px"}}>
    <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#8E9BD0", marginBottom: "18px"}}>
      <span className="opp-link" onClick={goHome} style={{color: "#8E9BD0"}}>
        Home
      </span>
      /
      <span style={{color: "#CAD4F2"}}>
        Knowledge Hub
      </span>
    </div>
    <h1 className="hero-h1" style={{margin: "0", color: "#FFFFFF", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.5px", maxWidth: "680px"}}>
      Guides for the long game.
    </h1>
    <p style={{margin: "18px 0 0", color: "#CAD4F2", fontSize: "clamp(15px,1.6vw,18px)", lineHeight: "1.55", maxWidth: "560px"}}>
      Clear, practical knowledge to help you buy, build and invest in African real estate without getting burned.
    </p>
    <SearchPill />
    <div style={{display: "flex", gap: "9px", flexWrap: "wrap", marginTop: "18px"}}>
      <span className="opp-chip opp-link" style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "7px 14px", borderRadius: "20px", color: "#E7EEFB", fontSize: "13px"}}>
        Land Safety
      </span>
      <span className="opp-chip opp-link" style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "7px 14px", borderRadius: "20px", color: "#E7EEFB", fontSize: "13px"}}>
        Diaspora
      </span>
      <span className="opp-chip opp-link" style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "7px 14px", borderRadius: "20px", color: "#E7EEFB", fontSize: "13px"}}>
        Building
      </span>
      <span className="opp-chip opp-link" style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "7px 14px", borderRadius: "20px", color: "#E7EEFB", fontSize: "13px"}}>
        Investment
      </span>
      <span className="opp-chip opp-link" style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "7px 14px", borderRadius: "20px", color: "#E7EEFB", fontSize: "13px"}}>
        Legal
      </span>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
  <div className="opp-card split-hero" onClick={goArticle} style={{gridTemplateColumns: "1.1fr .9fr", background: "#fff", border: "1px solid #D7E3F4", borderRadius: "14px", overflow: "hidden", cursor: "pointer", marginBottom: "30px"}}>
    <div style={{position: "relative", minHeight: "280px", background: "#02095B"}}>
      <ImageSlot id="hub-feat" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
      <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(2,9,91,.2),rgba(2,9,91,.55))"}}></div>
      <span style={{position: "absolute", left: "18px", top: "18px", background: "#1A2CC3", color: "#fff", fontSize: "10.5px", fontWeight: "600", letterSpacing: ".6px", padding: "5px 11px", borderRadius: "4px"}}>
        FEATURED · LAND SAFETY
      </span>
    </div>
    <div style={{padding: "34px 36px", display: "flex", flexDirection: "column", justifyContent: "center"}}>
      <h2 style={{margin: "0", fontSize: "26px", fontWeight: "700", color: "#0B1030", lineHeight: "1.2", letterSpacing: "-.3px"}}>
        How to verify a title deed before you buy land in Kenya
      </h2>
      <p style={{margin: "14px 0 0", fontSize: "15px", color: "#4B564F", lineHeight: "1.65"}}>
        The nine official searches and checks every buyer should complete — and which vetted expert should run each one — before a single shilling changes hands.
      </p>
      <div style={{marginTop: "18px", display: "flex", alignItems: "center", gap: "14px", fontSize: "13px", color: "#7484AE"}}>
        <span>
          8 min read
        </span>
        <span>
          ·
        </span>
        <span>
          Land 
          &
           Legal
        </span>
      </div>
      <span style={{marginTop: "18px", color: "#1A2CC3", fontWeight: "600", fontSize: "14.5px"}}>
        Read the guide →
      </span>
    </div>
  </div>
  <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: "20px"}}>
    {guides.map((g, __i) => (
      <React.Fragment key={__i}>
        <div className="opp-card" onClick={goArticle} style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", overflow: "hidden", cursor: "pointer"}}>
          <div style={{position: "relative", height: "150px", background: "#02095B"}}>
            <ImageSlot id={g.slotId} style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
            <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(2,9,91,.15),rgba(2,9,91,.5))"}}></div>
            <span style={{position: "absolute", left: "14px", top: "14px", background: "#1A2CC3", color: "#fff", fontSize: "10px", fontWeight: "600", letterSpacing: ".6px", padding: "4px 9px", borderRadius: "3px"}}>
              {g.tag}
            </span>
          </div>
          <div style={{padding: "18px 20px 20px"}}>
            <h3 style={{margin: "0", fontSize: "16.5px", fontWeight: "600", color: "#0B1030", lineHeight: "1.3"}}>
              {g.title}
            </h3>
            <div style={{marginTop: "11px", fontSize: "12px", color: "#7484AE", letterSpacing: ".4px"}}>
              {g.read}
            </div>
          </div>
        </div>
      </React.Fragment>
    ))}
  </div>
</section>
<section className="pad-x" style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4", paddingTop: "48px", paddingBottom: "48px"}}>
  <div style={{maxWidth: "720px", margin: "0 auto", textAlign: "center"}}>
    <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px"}}>
      Get the long-game brief
    </h2>
    <p style={{margin: "12px auto 22px", color: "#4B564F", fontSize: "15px", lineHeight: "1.6", maxWidth: "520px"}}>
      Occasional, genuinely useful guidance on buying, building and investing — straight to your inbox.
    </p>
    <div style={{display: "flex", gap: "10px", maxWidth: "460px", margin: "0 auto", flexWrap: "wrap"}}>
      <input type="text" placeholder="your@email.com" style={{flex: "1", minWidth: "200px", padding: "13px 16px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "14.5px", background: "#fff", outline: "none"}} />
      <button className="opp-btn" style={{background: "#1A2CC3", color: "#fff", padding: "13px 24px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "600", letterSpacing: ".4px"}}>
        Subscribe
      </button>
    </div>
  </div>
</section>
    </div>
  );
}
