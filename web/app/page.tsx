"use client";
import { useState } from "react";
import React from "react";
import { useRouter } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";
import CategoryIcon from "@/components/CategoryIcon";
import SearchPill from "@/components/SearchPill";
import { CATEGORY_DEFS, EXPERTS, JOURNEYS, FAQS, categorySlug, FEATURED_PROFILE_SLUG } from "@/lib/data";

export default function HomePage() {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState(0);

  const goDirectory = () => router.push("/directory");
  const goBeExpert = () => router.push("/be-an-expert");
  const goVetting = () => router.push("/vetting-standards");
  const goGroup = () => router.push("/group");
  const goRequest = () => router.push("/request");
  const goHub = () => router.push("/knowledge-hub");
  const goContact = () => router.push("/contact");
  const scrollCatsLeft = () => document.getElementById("cat-rail")?.scrollBy({ left: -520, behavior: "smooth" });
  const scrollCatsRight = () => document.getElementById("cat-rail")?.scrollBy({ left: 520, behavior: "smooth" });

  const categories = CATEGORY_DEFS.map(([name, , count]) => ({
    name,
    count,
    onOpen: () => router.push(`/category/${categorySlug(name)}`),
  }));

  const featured = EXPERTS.filter((e) => e.vetting === "Preferred Expert" || e.vetting === "Strategic Partner")
    .slice(0, 3)
    .map((ex) => ({ ...ex, onView: () => router.push(`/experts/${FEATURED_PROFILE_SLUG}`) }));

  const journeys = JOURNEYS.map((label) => ({ label, onClick: () => router.push("/directory") }));

  const faqs = FAQS.map((f, i) => ({
    ...f,
    open: i === openFaq,
    sign: i === openFaq ? "–" : "+",
    onToggle: () => setOpenFaq((cur) => (cur === i ? -1 : i)),
  }));

  return (
    <div className="pg">
<section style={{position: "relative", minHeight: "calc(100vh - 70px)", display: "flex", alignItems: "center", justifyContent: "center", background: "#02095B", overflow: "hidden"}}>
  <ImageSlot id="home-hero" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" fit="cover" placeholder="" />
  <div style={{position: "absolute", inset: "0", background: "radial-gradient(130% 100% at 50% 0%,rgba(26,44,195,.45),transparent 55%),linear-gradient(180deg,rgba(2,9,91,.72),rgba(2,9,91,.88))"}}></div>
  <div style={{position: "absolute", inset: "0", opacity: ".05", backgroundImage: "repeating-linear-gradient(135deg,#A5D7FC 0 1px,transparent 1px 30px)"}}></div>
  <div className="pad-x" style={{position: "relative", width: "100%", maxWidth: "920px", margin: "0 auto", textAlign: "center", paddingTop: "40px", paddingBottom: "80px"}}>
    <div style={{display: "inline-flex", alignItems: "center", gap: "9px", color: "#A5D7FC", fontSize: "11px", letterSpacing: "2.6px", marginBottom: "26px"}}>
      <span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#A5D7FC", boxShadow: "0 0 0 4px rgba(165,215,252,.18)"}}></span>
      TRUSTED REAL ESTATE INTELLIGENCE · LOCAL 
      &
       INTERNATIONAL
      
    </div>
    <h1 className="hero-h1" style={{margin: "0 auto", color: "#FFFFFF", fontWeight: "700", lineHeight: "1.02", letterSpacing: "-.5px", maxWidth: "820px", fontSize: "70px"}}>
      At the center of every real estate decision.
    </h1>
    <p style={{margin: "22px auto 0", color: "#CAD4F2", lineHeight: "1.55", maxWidth: "620px", fontWeight: "400", fontSize: "18px", marginBottom: "30px"}}>
      Search vetted experts, verify the facts and move with confidence whether you are buying down the road or from across the world.
    </p>
    <SearchPill dark />
    <div style={{display: "flex", flexWrap: "wrap", gap: "9px", justifyContent: "center", marginTop: "40px"}}>
      <span className="opp-chip opp-link" onClick={goDirectory} style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "8px 15px", borderRadius: "22px", color: "#E7EEFB", fontSize: "13.5px"}}>
        Buy land safely
      </span>
      <span className="opp-chip opp-link" onClick={goDirectory} style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "8px 15px", borderRadius: "22px", color: "#E7EEFB", fontSize: "13.5px"}}>
        Find a lawyer
      </span>
      <span className="opp-chip opp-link" onClick={goDirectory} style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "8px 15px", borderRadius: "22px", color: "#E7EEFB", fontSize: "13.5px"}}>
        Get a valuation
      </span>
      <span className="opp-chip opp-link" onClick={goDirectory} style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "8px 15px", borderRadius: "22px", color: "#E7EEFB", fontSize: "13.5px"}}>
        Build on my land
      </span>
      <span className="opp-chip opp-link" onClick={goDirectory} style={{border: "1px solid rgba(165,215,252,.32)", background: "rgba(255,255,255,.06)", padding: "8px 15px", borderRadius: "22px", color: "#E7EEFB", fontSize: "13.5px"}}>
        Buying from abroad
      </span>
    </div>
    <div style={{display: "flex", flexWrap: "wrap", gap: "10px 30px", justifyContent: "center", marginTop: "38px", color: "#9FB0E0", fontSize: "13px", letterSpacing: ".4px"}}>
      <span style={{display: "flex", alignItems: "center", gap: "7px"}}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2">
          <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
          <path d="M9 12l2 2 4-4"></path>
        </svg>
        1,240+ vetted experts
      </span>
      <span style={{display: "flex", alignItems: "center", gap: "7px"}}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2">
          <path d="M12 21s7-5.7 7-11a7 7 0 10-14 0c0 5.3 7 11 7 11z"></path>
          <circle cx="12" cy="10" r="2.5"></circle>
        </svg>
        47 counties 
        &
         diaspora
      </span>
      <span style={{display: "flex", alignItems: "center", gap: "7px"}}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2">
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
        100% documents checked
      </span>
    </div>
  </div>
  <div style={{position: "absolute", left: "0", right: "0", bottom: "0", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "16px", color: "#8E9BD0", fontSize: "12px", letterSpacing: "1.5px"}}>
    <span>
      SCROLL TO EXPLORE
    </span>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8E9BD0" strokeWidth="2">
      <path d="M6 9l6 6 6-6"></path>
    </svg>
  </div>
</section>
<section id="why" className="sec-pad" style={{maxWidth: "1000px", margin: "0 auto", textAlign: "center", scrollMarginTop: "120px"}}>
  <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "14px"}}>
    WHY OPPENHAUS
  </div>
  <h2 className="sec-h2" style={{margin: "0 auto", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px", maxWidth: "820px", lineHeight: "1.2"}}>
    Real estate is where trust is hardest — and matters most.
  </h2>
  <p style={{margin: "18px auto 0", color: "#4B564F", fontSize: "clamp(15px,1.7vw,18px)", lineHeight: "1.65", maxWidth: "680px"}}>
    Fraudulent titles, unlicensed agents, hidden costs and bad advice cost people their savings every day. Oppenhaus sits in the middle of every decision — verifying the experts, so you move with facts, not hope.
  </p>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4", borderBottom: "1px solid #D7E3F4"}}>
  <div className="sec-pad split-2" style={{maxWidth: "1240px", margin: "0 auto", alignItems: "stretch"}}>
    <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "16px", padding: "38px 36px", display: "flex", flexDirection: "column"}}>
      <div style={{display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "7px", background: "#EAF1FB", color: "#1A2CC3", fontSize: "11px", fontWeight: "600", letterSpacing: "1.5px", padding: "6px 12px", borderRadius: "20px"}}>
        BUYING · BUILDING · INVESTING
      </div>
      <h3 style={{margin: "18px 0 0", fontSize: "25px", fontWeight: "600", color: "#0B1030", lineHeight: "1.2"}}>
        Looking for an expert?
      </h3>
      <p style={{margin: "12px 0 0", fontSize: "15px", color: "#4B564F", lineHeight: "1.6"}}>
        Stop gambling on referrals and guesswork. Find professionals who have been vetted, verified and trusted by Oppenhaus — before your money is on the line.
      </p>
      <div style={{display: "flex", flexDirection: "column", gap: "13px", margin: "22px 0 26px"}}>
        <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.2" style={{flex: "none", marginTop: "1px"}}>
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          <span style={{fontSize: "14.5px", color: "#1D2522"}}>
            Every licence, document and track record checked
          </span>
        </div>
        <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.2" style={{flex: "none", marginTop: "1px"}}>
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          <span style={{fontSize: "14.5px", color: "#1D2522"}}>
            Matched to your need, location and budget
          </span>
        </div>
        <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.2" style={{flex: "none", marginTop: "1px"}}>
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          <span style={{fontSize: "14.5px", color: "#1D2522"}}>
            Buy with confidence — locally or from the diaspora
          </span>
        </div>
      </div>
      <button className="opp-btn" onClick={goDirectory} style={{marginTop: "auto", background: "#1A2CC3", color: "#FFFFFF", padding: "14px 24px", borderRadius: "8px", fontSize: "15px", fontWeight: "600", letterSpacing: ".4px"}}>
        Find an Expert
      </button>
    </div>
    <div style={{background: "#02095B", color: "#F4F8FE", borderRadius: "16px", padding: "38px 36px", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden"}}>
      <div style={{position: "absolute", inset: "0", opacity: ".06", backgroundImage: "repeating-linear-gradient(135deg,#A5D7FC 0 1px,transparent 1px 28px)"}}></div>
      <div style={{position: "relative", display: "flex", flexDirection: "column", height: "100%"}}>
        <div style={{display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "7px", background: "rgba(165,215,252,.14)", color: "#A5D7FC", fontSize: "11px", fontWeight: "600", letterSpacing: "1.5px", padding: "6px 12px", borderRadius: "20px"}}>
          LAWYERS · AGENTS · VALUERS · BUILDERS
        </div>
        <h3 style={{margin: "18px 0 0", fontSize: "25px", fontWeight: "600", color: "#FFFFFF", lineHeight: "1.2"}}>
          Are you an expert?
        </h3>
        <p style={{margin: "12px 0 0", fontSize: "15px", color: "#CAD4F2", lineHeight: "1.6"}}>
          Trust is your hardest sale. Earn the Oppenhaus badge and let serious, ready clients find you — without chasing leads or competing on price alone.
        </p>
        <div style={{display: "flex", flexDirection: "column", gap: "13px", margin: "22px 0 26px"}}>
          <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.2" style={{flex: "none", marginTop: "1px"}}>
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
            <span style={{fontSize: "14.5px", color: "#E7EEFB"}}>
              Verified profile with your Oppenhaus trust badge
            </span>
          </div>
          <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.2" style={{flex: "none", marginTop: "1px"}}>
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
            <span style={{fontSize: "14.5px", color: "#E7EEFB"}}>
              Direct introductions from high-intent clients
            </span>
          </div>
          <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.2" style={{flex: "none", marginTop: "1px"}}>
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
            <span style={{fontSize: "14.5px", color: "#E7EEFB"}}>
              Stand out on credibility, not classified noise
            </span>
          </div>
        </div>
        <button className="opp-btn" onClick={goBeExpert} style={{marginTop: "auto", background: "#A5D7FC", color: "#02095B", padding: "14px 24px", borderRadius: "8px", fontSize: "15px", fontWeight: "600", letterSpacing: ".4px"}}>
          Be An Expert — $23.99/mo
        </button>
      </div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
  <div style={{textAlign: "center", maxWidth: "640px", margin: "0 auto 44px"}}>
    <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "12px"}}>
      HOW OPPENHAUS WORKS
    </div>
    <h2 className="sec-h2" style={{margin: "0 auto", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px"}}>
      Trust, in three simple steps
    </h2>
  </div>
  <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "22px"}}>
    <div style={{textAlign: "center", padding: "0 14px"}}>
      <div style={{width: "64px", height: "64px", margin: "0 auto", border: "1.5px solid #1A2CC3", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", color: "#1A2CC3"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="11" cy="11" r="7"></circle>
          <path d="M21 21l-4-4"></path>
        </svg>
      </div>
      <h3 style={{margin: "18px 0 0", fontSize: "19px", fontWeight: "700", color: "#0B1030"}}>
        1 · Search or ask
      </h3>
      <p style={{margin: "10px auto 0", fontSize: "14.5px", color: "#4B564F", lineHeight: "1.6", maxWidth: "300px"}}>
        Tell us what you need — a lawyer, a valuer, a surveyor — or simply describe your situation.
      </p>
    </div>
    <div style={{textAlign: "center", padding: "0 14px"}}>
      <div style={{width: "64px", height: "64px", margin: "0 auto", border: "1.5px solid #1A2CC3", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", color: "#1A2CC3"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
          <path d="M9 12l2 2 4-4"></path>
        </svg>
      </div>
      <h3 style={{margin: "18px 0 0", fontSize: "19px", fontWeight: "700", color: "#0B1030"}}>
        2 · Match with vetted experts
      </h3>
      <p style={{margin: "10px auto 0", fontSize: "14.5px", color: "#4B564F", lineHeight: "1.6", maxWidth: "300px"}}>
        Every professional is verified against our four-tier standard before they ever reach you.
      </p>
    </div>
    <div style={{textAlign: "center", padding: "0 14px"}}>
      <div style={{width: "64px", height: "64px", margin: "0 auto", border: "1.5px solid #1A2CC3", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", color: "#1A2CC3"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
      </div>
      <h3 style={{margin: "18px 0 0", fontSize: "19px", fontWeight: "700", color: "#0B1030"}}>
        3 · Move with confidence
      </h3>
      <p style={{margin: "10px auto 0", fontSize: "14.5px", color: "#4B564F", lineHeight: "1.6", maxWidth: "300px"}}>
        Buy, sell, build or invest on solid ground — locally or from the diaspora.
      </p>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
  <div style={{display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "14px", marginBottom: "24px"}}>
    <div>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "10px"}}>
        BROWSE BY EXPERTISE
      </div>
      <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px"}}>
        Every expert your property journey needs
      </h2>
    </div>
    <div style={{display: "flex", alignItems: "center", gap: "14px"}}>
      <div style={{display: "flex", gap: "8px"}}>
        <button className="cat-nav opp-btn" onClick={scrollCatsLeft} aria-label="Scroll left" style={{width: "42px", height: "42px", borderRadius: "50%", background: "#fff", border: "1px solid #C2D2E8", display: "flex", alignItems: "center", justifyContent: "center"}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#02095B" strokeWidth="2.2">
            <path d="M15 6l-6 6 6 6"></path>
          </svg>
        </button>
        <button className="cat-nav opp-btn" onClick={scrollCatsRight} aria-label="Scroll right" style={{width: "42px", height: "42px", borderRadius: "50%", background: "#fff", border: "1px solid #C2D2E8", display: "flex", alignItems: "center", justifyContent: "center"}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#02095B" strokeWidth="2.2">
            <path d="M9 6l6 6-6 6"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
  <div style={{position: "relative"}}>
    <div id="cat-rail" className="cat-rail" style={{display: "flex", gap: "16px", overflowX: "auto", scrollBehavior: "smooth", padding: "6px 2px 18px", scrollbarWidth: "none"}}>
      {categories.map((cat, __i) => (
        <React.Fragment key={__i}>
          <div className="opp-cat" onClick={cat.onOpen} style={{flex: "0 0 auto", width: "172px", cursor: "pointer", background: "#fff", border: "1px solid #D7E3F4", borderRadius: "14px", padding: "26px 20px 22px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "16px", transition: "transform .2s,box-shadow .2s,border-color .2s,background .2s"}}>
            <div className="opp-catcode" style={{width: "72px", height: "72px", borderRadius: "16px", background: "#EAF1FB", display: "flex", alignItems: "center", justifyContent: "center", color: "#1A2CC3", transition: "background .2s,color .2s"}}>
              <CategoryIcon name={cat.name} size={36} />
            </div>
            <div>
              <div className="opp-catname" style={{fontSize: "14.5px", fontWeight: "600", color: "#1D2522", lineHeight: "1.25"}}>
                {cat.name}
              </div>
              <div className="opp-catcount" style={{fontSize: "12px", color: "#7B857D", marginTop: "5px"}}>
                {`${cat.count} experts`}
              </div>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
    <div className="cat-fade" style={{position: "absolute", top: "0", right: "0", bottom: "18px", width: "56px", background: "linear-gradient(90deg,rgba(244,248,254,0),#F4F8FE)", pointerEvents: "none"}}></div>
  </div>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4", borderBottom: "1px solid #D7E3F4"}}>
  <div className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
    <div style={{display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "14px", marginBottom: "30px"}}>
      <div>
        <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "10px"}}>
          FEATURED VETTED EXPERTS
        </div>
        <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: ".2px"}}>
          Preferred experts 
          &
           strategic partners
        </h2>
      </div>
      <span className="opp-link" onClick={goDirectory} style={{color: "#02095B", fontWeight: "600", fontSize: "14px", letterSpacing: ".5px"}}>
        Browse the directory →
      </span>
    </div>
    <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(312px,1fr))", gap: "20px"}}>
      {featured.map((ex, __i) => (
        <React.Fragment key={__i}>
          <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "22px", display: "flex", flexDirection: "column"}}>
            <div style={{display: "flex", gap: "14px", alignItems: "flex-start"}}>
              <div style={{width: "54px", height: "54px", borderRadius: "50%", background: ex.avatarBg, color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px", letterSpacing: ".5px", flex: "none"}}>
                {ex.initials}
              </div>
              <div style={{flex: "1", minWidth: "0"}}>
                <div style={{fontSize: "16.5px", fontWeight: "600", color: "#0B1030", lineHeight: "1.2"}}>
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
                {`
                Oppenhaus ${ex.vetting}
              `}
              </span>
              <span style={{fontSize: "12px", color: "#5C665F"}}>
                {`· ${ex.years} yrs`}
              </span>
            </div>
            <div style={{display: "flex", gap: "7px", marginTop: "14px", flexWrap: "wrap"}}>
              {ex.specs.map((sp, __i) => (
                <React.Fragment key={__i}>
                  <span style={{background: "#EAF1FB", color: "#3C4842", fontSize: "11.5px", padding: "4px 9px", borderRadius: "4px"}}>
                    {sp}
                  </span>
                </React.Fragment>
              ))}
            </div>
            <div style={{marginTop: "14px", fontSize: "12.5px", color: "#5C665F"}}>
              <span style={{color: "#1A2CC3", fontWeight: "600"}}>
                Best for:
              </span>
               {ex.bestFor}
            </div>
            <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "16px", paddingTop: "15px", borderTop: "1px solid #E8EFF8"}}>
              <span style={{fontSize: "11.5px", color: "#5C665F", display: "flex", alignItems: "center", gap: "6px"}}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#02095B" strokeWidth="2.4">
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
                Documents verified
              </span>
              <span className="opp-link" onClick={ex.onView} style={{color: "#02095B", fontWeight: "600", fontSize: "13px"}}>
                View profile →
              </span>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
  <div style={{textAlign: "center", maxWidth: "640px", margin: "0 auto 40px"}}>
    <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "10px"}}>
      HOW OPPENHAUS VETTING WORKS
    </div>
    <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px"}}>
      We do the diligence so you don&apos;t carry the risk
    </h2>
  </div>
  <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(232px,1fr))", gap: "1px", background: "#D7E3F4", border: "1px solid #D7E3F4", borderRadius: "10px", overflow: "hidden"}}>
    <div style={{background: "#F4F8FE", padding: "28px 24px"}}>
      <div style={{color: "#1A2CC3", fontSize: "13px", fontWeight: "700", letterSpacing: "1px"}}>
        01
      </div>
      <div style={{fontSize: "17px", fontWeight: "600", color: "#0B1030", marginTop: "12px"}}>
        Application 
        &
         identity
      </div>
      <p style={{fontSize: "13.5px", color: "#5C665F", lineHeight: "1.55", margin: "8px 0 0"}}>
        Every expert submits firm details, ID and professional history before review begins.
      </p>
    </div>
    <div style={{background: "#F4F8FE", padding: "28px 24px"}}>
      <div style={{color: "#1A2CC3", fontSize: "13px", fontWeight: "700", letterSpacing: "1px"}}>
        02
      </div>
      <div style={{fontSize: "17px", fontWeight: "600", color: "#0B1030", marginTop: "12px"}}>
        Document verification
      </div>
      <p style={{fontSize: "13.5px", color: "#5C665F", lineHeight: "1.55", margin: "8px 0 0"}}>
        Licences, registrations, practising certificates and references are checked against source registries.
      </p>
    </div>
    <div style={{background: "#F4F8FE", padding: "28px 24px"}}>
      <div style={{color: "#1A2CC3", fontSize: "13px", fontWeight: "700", letterSpacing: "1px"}}>
        03
      </div>
      <div style={{fontSize: "17px", fontWeight: "600", color: "#0B1030", marginTop: "12px"}}>
        Track-record review
      </div>
      <p style={{fontSize: "13.5px", color: "#5C665F", lineHeight: "1.55", margin: "8px 0 0"}}>
        Past projects, client outcomes and conduct history are assessed by the Oppenhaus standards panel.
      </p>
    </div>
    <div style={{background: "#F4F8FE", padding: "28px 24px"}}>
      <div style={{color: "#1A2CC3", fontSize: "13px", fontWeight: "700", letterSpacing: "1px"}}>
        04
      </div>
      <div style={{fontSize: "17px", fontWeight: "600", color: "#0B1030", marginTop: "12px"}}>
        Tier 
        &
         ongoing renewal
      </div>
      <p style={{fontSize: "13.5px", color: "#5C665F", lineHeight: "1.55", margin: "8px 0 0"}}>
        A vetting tier is assigned and re-confirmed annually. Standards slip, the badge goes.
      </p>
    </div>
  </div>
</section>
<section style={{background: "#02095B", color: "#F4F8FE"}}>
  <div className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
    <div style={{display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "14px", marginBottom: "30px"}}>
      <div>
        <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "3px", marginBottom: "10px"}}>
          POPULAR REAL ESTATE JOURNEYS
        </div>
        <h2 className="sec-h2" style={{margin: "0", color: "#F4F8FE", fontWeight: "600"}}>
          Start from where you are
        </h2>
      </div>
      <span className="opp-link" onClick={goRequest} style={{color: "#A5D7FD", fontWeight: "600", fontSize: "14px", letterSpacing: ".5px"}}>
        Not sure? Request guidance →
      </span>
    </div>
    <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(252px,1fr))", gap: "12px"}}>
      {journeys.map((jn, __i) => (
        <React.Fragment key={__i}>
          <div className="opp-link" onClick={jn.onClick} style={{background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "8px", padding: "17px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px"}}>
            <span style={{fontSize: "14.5px", color: "#E8EFF8", letterSpacing: ".2px"}}>
              {jn.label}
            </span>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2" style={{flex: "none"}}>
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg>
          </div>
        </React.Fragment>
      ))}
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
  <div style={{display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "14px", marginBottom: "30px"}}>
    <div>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "10px"}}>
        KNOWLEDGE HUB
      </div>
      <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px"}}>
        Guides for the long game
      </h2>
    </div>
    <span className="opp-link" onClick={goHub} style={{color: "#02095B", fontWeight: "600", fontSize: "14px", letterSpacing: ".5px"}}>
      All guides →
    </span>
  </div>
  <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "20px"}}>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", overflow: "hidden", cursor: "pointer"}}>
      <div style={{position: "relative", height: "152px", background: "#0A1450"}}>
        <ImageSlot id="guide-1" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(10,20,80,.25),rgba(10,20,80,.55))"}}></div>
        <span style={{position: "absolute", left: "14px", top: "14px", background: "#1A2CC3", color: "#FFFFFF", fontSize: "10.5px", fontWeight: "600", letterSpacing: ".6px", padding: "4px 9px", borderRadius: "3px"}}>
          LAND SAFETY
        </span>
      </div>
      <div style={{padding: "18px 20px 20px"}}>
        <h3 style={{margin: "0", fontSize: "17px", fontWeight: "600", color: "#0B1030", lineHeight: "1.3"}}>
          How to verify a title deed before you buy land in Kenya
        </h3>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.5", margin: "9px 0 0"}}>
          The nine searches and checks every buyer should complete — and who should run them.
        </p>
        <div style={{marginTop: "13px", fontSize: "12px", color: "#1A2CC3", letterSpacing: ".5px"}}>
          8 min read
        </div>
      </div>
    </div>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", overflow: "hidden", cursor: "pointer"}}>
      <div style={{position: "relative", height: "152px", background: "#0A1450"}}>
        <ImageSlot id="guide-2" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(10,20,80,.25),rgba(10,20,80,.55))"}}></div>
        <span style={{position: "absolute", left: "14px", top: "14px", background: "#1A2CC3", color: "#FFFFFF", fontSize: "10.5px", fontWeight: "600", letterSpacing: ".6px", padding: "4px 9px", borderRadius: "3px"}}>
          DIASPORA
        </span>
      </div>
      <div style={{padding: "18px 20px 20px"}}>
        <h3 style={{margin: "0", fontSize: "17px", fontWeight: "600", color: "#0B1030", lineHeight: "1.3"}}>
          Buying property from the diaspora without getting burned
        </h3>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.5", margin: "9px 0 0"}}>
          How to appoint trusted experts, structure payments and verify progress from abroad.
        </p>
        <div style={{marginTop: "13px", fontSize: "12px", color: "#1A2CC3", letterSpacing: ".5px"}}>
          10 min read
        </div>
      </div>
    </div>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", overflow: "hidden", cursor: "pointer"}}>
      <div style={{position: "relative", height: "152px", background: "#0A1450"}}>
        <ImageSlot id="guide-3" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(10,20,80,.25),rgba(10,20,80,.55))"}}></div>
        <span style={{position: "absolute", left: "14px", top: "14px", background: "#1A2CC3", color: "#FFFFFF", fontSize: "10.5px", fontWeight: "600", letterSpacing: ".6px", padding: "4px 9px", borderRadius: "3px"}}>
          INVESTMENT
        </span>
      </div>
      <div style={{padding: "18px 20px 20px"}}>
        <h3 style={{margin: "0", fontSize: "17px", fontWeight: "600", color: "#0B1030", lineHeight: "1.3"}}>
          Furnished apartments: calculating real rental yield
        </h3>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.5", margin: "9px 0 0"}}>
          Beyond the glossy brochure — occupancy, service charge and the numbers that actually matter.
        </p>
        <div style={{marginTop: "13px", fontSize: "12px", color: "#1A2CC3", letterSpacing: ".5px"}}>
          9 min read
        </div>
      </div>
    </div>
  </div>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4", borderBottom: "1px solid #D7E3F4"}}>
  <div className="sec-pad split-2" style={{maxWidth: "1240px", margin: "0 auto"}}>
    <div>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "14px"}}>
        THE OPPENHAUS STANDARD
      </div>
      <h2 className="sec-h2" style={{margin: "0", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px", lineHeight: "1.1"}}>
        Not an open listing site. A vetted trust layer.
      </h2>
      <p style={{fontSize: "15.5px", color: "#4B564F", lineHeight: "1.6", margin: "18px 0 0", maxWidth: "480px"}}>
        Anyone can list themselves online. Oppenhaus exists for the opposite reason — every expert earns one of four tiers, and keeps it only by upholding our ethics standard year after year.
      </p>
      <button className="opp-btn" onClick={goVetting} style={{marginTop: "24px", background: "#02095B", color: "#F4F8FE", padding: "13px 24px", borderRadius: "4px", fontSize: "14px", fontWeight: "600", letterSpacing: ".5px"}}>
        Read the Vetting Standard
      </button>
    </div>
    <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
      <div style={{display: "flex", gap: "14px", alignItems: "flex-start", background: "#fff", border: "1px solid #D7E3F4", borderLeft: "3px solid #A5D7FC", borderRadius: "8px", padding: "16px 18px"}}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#02095B" strokeWidth="1.8" style={{flex: "none", marginTop: "2px"}}>
          <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
          <path d="M9 12l2 2 4-4"></path>
        </svg>
        <div>
          <div style={{fontWeight: "600", fontSize: "15.5px", color: "#0B1030"}}>
            Oppenhaus Verified
          </div>
          <div style={{fontSize: "13px", color: "#5C665F", marginTop: "3px"}}>
            Identity, licence and documents confirmed.
          </div>
        </div>
      </div>
      <div style={{display: "flex", gap: "14px", alignItems: "flex-start", background: "#fff", border: "1px solid #D7E3F4", borderLeft: "3px solid #02095B", borderRadius: "8px", padding: "16px 18px"}}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#02095B" strokeWidth="1.8" style={{flex: "none", marginTop: "2px"}}>
          <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
          <path d="M9 12l2 2 4-4"></path>
        </svg>
        <div>
          <div style={{fontWeight: "600", fontSize: "15.5px", color: "#0B1030"}}>
            Oppenhaus Vetted
          </div>
          <div style={{fontSize: "13px", color: "#5C665F", marginTop: "3px"}}>
            Track record reviewed and references checked.
          </div>
        </div>
      </div>
      <div style={{display: "flex", gap: "14px", alignItems: "flex-start", background: "#fff", border: "1px solid #D7E3F4", borderLeft: "3px solid #1A2CC3", borderRadius: "8px", padding: "16px 18px"}}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="1.8" style={{flex: "none", marginTop: "2px"}}>
          <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
          <path d="M9 12l2 2 4-4"></path>
        </svg>
        <div>
          <div style={{fontWeight: "600", fontSize: "15.5px", color: "#0B1030"}}>
            Oppenhaus Preferred Expert
          </div>
          <div style={{fontSize: "13px", color: "#5C665F", marginTop: "3px"}}>
            Consistently strong outcomes across many clients.
          </div>
        </div>
      </div>
      <div style={{display: "flex", gap: "14px", alignItems: "flex-start", background: "#03082E", border: "1px solid #03082E", borderLeft: "3px solid #1A2CC3", borderRadius: "8px", padding: "16px 18px"}}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="1.8" style={{flex: "none", marginTop: "2px"}}>
          <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
          <path d="M9 12l2 2 4-4"></path>
        </svg>
        <div>
          <div style={{fontWeight: "600", fontSize: "15.5px", color: "#F4F8FE"}}>
            Oppenhaus Strategic Partner
          </div>
          <div style={{fontSize: "13px", color: "#CAD4F2", marginTop: "3px"}}>
            Deep, long-term partnership with the Oppenhaus ecosystem.
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
  <div className="split-hero" style={{background: "#0A1450", borderRadius: "14px", overflow: "hidden", position: "relative", gridTemplateColumns: "1.2fr .8fr"}}>
    <div style={{padding: "46px 48px"}}>
      <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "3px", marginBottom: "14px"}}>
        OPPENHAUS GROUP
      </div>
      <h2 style={{margin: "0", color: "#F4F8FE", fontWeight: "600", fontSize: "clamp(22px,2.6vw,30px)", lineHeight: "1.2", maxWidth: "520px"}}>
        Behind the directory is a long-game real estate ecosystem
      </h2>
      <p style={{fontSize: "14.5px", color: "#CAD4F2", lineHeight: "1.6", margin: "16px 0 0", maxWidth: "520px", fontWeight: "400"}}>
        Oppenhaus Group builds and holds the physical side — land, development, furnished apartments and community assets across Kenya and Africa. The directory is its digital trust layer.
      </p>
      <span className="opp-link" onClick={goGroup} style={{display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "22px", color: "#1A2CC3", fontWeight: "600", fontSize: "14px", letterSpacing: ".5px"}}>
        Explore Oppenhaus Group 
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2">
          <path d="M5 12h14M13 6l6 6-6 6"></path>
        </svg>
      </span>
    </div>
    <div style={{position: "relative", minHeight: "200px"}}>
      <ImageSlot id="group-teaser" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
      <div style={{position: "absolute", inset: "0", background: "linear-gradient(90deg,#0A1450,rgba(10,20,80,.1))"}}></div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "880px", margin: "0 auto"}}>
  <div style={{textAlign: "center", marginBottom: "38px"}}>
    <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "12px"}}>
      FREQUENTLY ASKED
    </div>
    <h2 className="sec-h2" style={{margin: "0 auto", color: "#0B1030", fontWeight: "700", letterSpacing: "-.4px"}}>
      Questions, answered
    </h2>
  </div>
  <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
    {faqs.map((f, __i) => (
      <React.Fragment key={__i}>
        <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", overflow: "hidden"}}>
          <div className="opp-link" onClick={f.onToggle} style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", padding: "20px 24px", cursor: "pointer"}}>
            <span style={{fontSize: "16.5px", fontWeight: "600", color: "#0B1030"}}>
              {f.q}
            </span>
            <span style={{flex: "none", width: "26px", height: "26px", borderRadius: "50%", background: "#EAF1FB", color: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: "600"}}>
              {f.sign}
            </span>
          </div>
          {f.open && (
            <>
              <div style={{padding: "0 24px 22px", fontSize: "14.5px", color: "#4B564F", lineHeight: "1.65"}}>
                {f.a}
              </div>
            </>
          )}
        </div>
      </React.Fragment>
    ))}
  </div>
  <div style={{textAlign: "center", marginTop: "30px", fontSize: "14.5px", color: "#4B564F"}}>
    Still have a question? 
    <span className="opp-link" onClick={goContact} style={{color: "#1A2CC3", fontWeight: "600"}}>
      Talk to us →
    </span>
  </div>
</section>
<section className="pad-x" style={{background: "#02095B", paddingTop: "56px", paddingBottom: "56px"}}>
  <div style={{maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "18px"}}>
    <div style={{background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "12px", padding: "30px 30px"}}>
      <h3 style={{margin: "0", color: "#F4F8FE", fontSize: "22px", fontWeight: "600"}}>
        Need an expert?
      </h3>
      <p style={{color: "#CAD4F2", fontSize: "14px", lineHeight: "1.55", margin: "10px 0 20px", fontWeight: "400"}}>
        Tell us your situation and we&apos;ll introduce you to the right vetted experts — free.
      </p>
      <button className="opp-btn" onClick={goRequest} style={{background: "#1A2CC3", color: "#FFFFFF", padding: "13px 24px", borderRadius: "4px", fontSize: "14px", fontWeight: "600", letterSpacing: ".5px"}}>
        Request an Expert
      </button>
    </div>
    <div style={{background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "12px", padding: "30px 30px"}}>
      <h3 style={{margin: "0", color: "#F4F8FE", fontSize: "22px", fontWeight: "600"}}>
        Are you an expert?
      </h3>
      <p style={{color: "#CAD4F2", fontSize: "14px", lineHeight: "1.55", margin: "10px 0 20px", fontWeight: "400"}}>
        Join a directory built on trust. Apply for vetting and reach serious, ready clients.
      </p>
      <button className="opp-btn opp-ghost" onClick={goBeExpert} style={{background: "transparent", color: "#F4F8FE", border: "1px solid #1A2CC3", padding: "13px 24px", borderRadius: "4px", fontSize: "14px", fontWeight: "600", letterSpacing: ".5px"}}>
        Apply as Expert
      </button>
    </div>
  </div>
</section>
    </div>
  );
}
