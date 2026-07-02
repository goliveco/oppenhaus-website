"use client";
import React from "react";
import { useRouter, useParams } from "next/navigation";
import CategoryIcon from "@/components/CategoryIcon";
import { CATEGORY_DEFS, EXPERTS, categorySlug, FEATURED_PROFILE_SLUG } from "@/lib/data";

export default function CategoryPage() {
  const router = useRouter();
  const params = useParams<{ slug: string }>();
  const catDef = CATEGORY_DEFS.find((c) => categorySlug(c[0]) === params.slug);
  const activeCat = catDef ? catDef[0] : "All";
  const activeCatCount = catDef ? catDef[2] : 0;
  const activeCatIcon = <CategoryIcon name={activeCat} size={40} />;

  const goHome = () => router.push("/");
  const goDirectory = () => router.push("/directory");
  const goRequest = () => router.push("/request");
  const filterCat = () => router.push(`/directory?cat=${encodeURIComponent(activeCat)}`);

  const filtered = EXPERTS.filter((e) => e.cat === activeCat)
    .slice(0, 3)
    .map((ex) => ({ ...ex, onView: () => router.push(`/experts/${FEATURED_PROFILE_SLUG}`) }));

  return (
    <div className="pg">
<section style={{position: "relative", background: "#02095B", color: "#F4F8FE", overflow: "hidden"}}>
  <div style={{position: "absolute", inset: "0", background: "radial-gradient(120% 90% at 88% 0%,rgba(26,44,195,.42),transparent 55%)"}}></div>
  <div style={{position: "absolute", inset: "0", opacity: ".05", backgroundImage: "repeating-linear-gradient(135deg,#A5D7FC 0 1px,transparent 1px 30px)"}}></div>
  <div className="hero-pad" style={{position: "relative", maxWidth: "1180px", margin: "0 auto", paddingTop: "40px", paddingBottom: "48px"}}>
    <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#8E9BD0", marginBottom: "22px"}}>
      <span className="opp-link" onClick={goHome} style={{color: "#8E9BD0"}}>
        Home
      </span>
      /
      <span className="opp-link" onClick={goDirectory} style={{color: "#8E9BD0"}}>
        Categories
      </span>
      /
      <span style={{color: "#CAD4F2"}}>
        {activeCat}
      </span>
    </div>
    <div style={{display: "flex", gap: "22px", alignItems: "center", flexWrap: "wrap"}}>
      <div style={{width: "78px", height: "78px", border: "1.5px solid #1A2CC3", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", color: "#A5D7FC", flex: "none"}}>
        {activeCatIcon}
      </div>
      <div>
        <h1 className="hero-h1" style={{margin: "0", color: "#FFFFFF", fontWeight: "700", lineHeight: "1.02", letterSpacing: "-.5px"}}>
          {activeCat}
        </h1>
        <div style={{marginTop: "10px", color: "#CAD4F2", fontSize: "15px", display: "flex", alignItems: "center", gap: "8px"}}>
          <span style={{color: "#A5D7FC", fontWeight: "600"}}>
            {`${activeCatCount} vetted`}
          </span>
           professionals · ready to be introduced
        </div>
      </div>
    </div>
    <div style={{display: "flex", gap: "14px", marginTop: "30px", flexWrap: "wrap"}}>
      <button className="opp-btn" onClick={filterCat} style={{background: "#1A2CC3", color: "#FFFFFF", padding: "13px 24px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "600", letterSpacing: ".4px"}}>
        {`Browse all ${activeCat}`}
      </button>
      <button className="opp-btn opp-ghost" onClick={goRequest} style={{background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: "12px 24px", borderRadius: "8px", fontSize: "14px", fontWeight: "600", letterSpacing: ".4px"}}>
        Request an introduction
      </button>
    </div>
  </div>
</section>
<section className="sec-pad split-2" style={{maxWidth: "1180px", margin: "0 auto", alignItems: "start"}}>
  <div>
    <h2 style={{margin: "0 0 14px", fontSize: "22px", fontWeight: "700", color: "#0B1030", letterSpacing: "-.3px"}}>
      When you need them
    </h2>
    <p style={{margin: "0", fontSize: "15.5px", color: "#4B564F", lineHeight: "1.7"}}>
      These professionals protect one of the highest-stakes moments in any property journey. Oppenhaus vets every listed expert in this category — verifying licences, registrations, track record and conduct — so you engage with confidence, not guesswork.
    </p>
    <div style={{marginTop: "24px", display: "flex", flexDirection: "column", gap: "12px"}}>
      <div style={{display: "flex", gap: "12px", alignItems: "flex-start"}}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.2" style={{flex: "none", marginTop: "1px"}}>
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
        <span style={{fontSize: "14.5px", color: "#1D2522"}}>
          Before you commit money, sign or build
        </span>
      </div>
      <div style={{display: "flex", gap: "12px", alignItems: "flex-start"}}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.2" style={{flex: "none", marginTop: "1px"}}>
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
        <span style={{fontSize: "14.5px", color: "#1D2522"}}>
          When buying remotely or from the diaspora
        </span>
      </div>
      <div style={{display: "flex", gap: "12px", alignItems: "flex-start"}}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.2" style={{flex: "none", marginTop: "1px"}}>
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
        <span style={{fontSize: "14.5px", color: "#1D2522"}}>
          When the stakes are too high to get it wrong
        </span>
      </div>
    </div>
  </div>
  <div style={{background: "#EAF1FB", border: "1px solid #D7E3F4", borderRadius: "14px", padding: "28px 28px"}}>
    <div style={{fontSize: "11px", letterSpacing: "1.6px", color: "#1A2CC3", marginBottom: "14px"}}>
      COMMON SPECIALIZATIONS
    </div>
    <div style={{display: "flex", gap: "9px", flexWrap: "wrap"}}>
      <span className="opp-chip" style={{background: "#fff", border: "1px solid #C2D2E8", color: "#1D2522", fontSize: "13px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
        Due diligence
      </span>
      <span className="opp-chip" style={{background: "#fff", border: "1px solid #C2D2E8", color: "#1D2522", fontSize: "13px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
        Diaspora clients
      </span>
      <span className="opp-chip" style={{background: "#fff", border: "1px solid #C2D2E8", color: "#1D2522", fontSize: "13px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
        Residential
      </span>
      <span className="opp-chip" style={{background: "#fff", border: "1px solid #C2D2E8", color: "#1D2522", fontSize: "13px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
        Commercial
      </span>
      <span className="opp-chip" style={{background: "#fff", border: "1px solid #C2D2E8", color: "#1D2522", fontSize: "13px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
        Land
      </span>
      <span className="opp-chip" style={{background: "#fff", border: "1px solid #C2D2E8", color: "#1D2522", fontSize: "13px", padding: "8px 14px", borderRadius: "20px", cursor: "pointer"}}>
        Investment
      </span>
    </div>
  </div>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4", borderBottom: "1px solid #D7E3F4"}}>
  <div className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
    <div style={{display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "14px", marginBottom: "28px"}}>
      <h2 className="sec-h2" style={{margin: "0", fontWeight: "700", color: "#0B1030", letterSpacing: "-.4px"}}>
        {`Featured in ${activeCat}`}
      </h2>
      <span className="opp-link" onClick={filterCat} style={{color: "#1A2CC3", fontWeight: "600", fontSize: "14px", letterSpacing: ".4px"}}>
        View all →
      </span>
    </div>
    <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: "18px"}}>
      {filtered.map((ex, __i) => (
        <React.Fragment key={__i}>
          <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "22px", display: "flex", flexDirection: "column"}}>
            <div style={{display: "flex", gap: "14px", alignItems: "flex-start"}}>
              <div style={{width: "52px", height: "52px", borderRadius: "50%", background: ex.avatarBg, color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "17px", flex: "none"}}>
                {ex.initials}
              </div>
              <div style={{flex: "1", minWidth: "0"}}>
                <div className="opp-link" onClick={ex.onView} style={{fontSize: "16.5px", fontWeight: "600", color: "#0B1030", lineHeight: "1.2"}}>
                  {ex.name}
                </div>
                <div style={{fontSize: "12.5px", color: "#7B857D", marginTop: "3px"}}>
                  {`${ex.cat} · ${ex.loc}`}
                </div>
              </div>
            </div>
            <div style={{marginTop: "14px", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap"}}>
              <span style={{display: "inline-flex", alignItems: "center", gap: "5px", background: ex.badgeBg, color: ex.badgeFg, fontSize: "10.5px", fontWeight: "600", letterSpacing: ".5px", padding: "4px 9px", borderRadius: "20px"}}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
                  <path d="M9 12l2 2 4-4"></path>
                </svg>
                {`Oppenhaus ${ex.vetting}`}
              </span>
              <span style={{fontSize: "12px", color: "#5C665F"}}>
                {`· ${ex.years} yrs`}
              </span>
            </div>
            <div style={{display: "flex", alignItems: "center", gap: "10px", marginTop: "17px", paddingTop: "16px", borderTop: "1px solid #E8EFF8"}}>
              <button className="opp-btn" onClick={goRequest} style={{flex: "1", background: "#1A2CC3", color: "#FFFFFF", padding: "11px", borderRadius: "5px", fontSize: "13px", fontWeight: "600", letterSpacing: ".4px"}}>
                Request introduction
              </button>
              <span className="opp-link" onClick={ex.onView} style={{fontSize: "13px", fontWeight: "600", color: "#1A2CC3", whiteSpace: "nowrap"}}>
                Profile →
              </span>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  </div>
</section>
    </div>
  );
}
