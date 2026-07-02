"use client";
import React from "react";
import { useRouter } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";
import { GUIDES, FEATURED_ARTICLE_SLUG } from "@/lib/data";

// As in the source prototype, every guide card and "Read the guide" link resolves to
// this single fully-written article regardless of slug — the other five guides in
// GUIDES never had article bodies authored.
export default function ArticlePage() {
  const router = useRouter();
  const goHome = () => router.push("/");
  const goHub = () => router.push("/knowledge-hub");
  const goDirectory = () => router.push("/directory");
  const goRequest = () => router.push("/request");
  const goArticle = () => router.push(`/knowledge-hub/${FEATURED_ARTICLE_SLUG}`);
  const guides = GUIDES;

  return (
    <div className="pg">
<article>
  <div className="pad-x" style={{maxWidth: "760px", margin: "0 auto", paddingTop: "40px"}}>
    <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#7484AE", marginBottom: "18px"}}>
      <span className="opp-link" onClick={goHome} style={{color: "#7484AE"}}>
        Home
      </span>
      /
      <span className="opp-link" onClick={goHub} style={{color: "#7484AE"}}>
        Knowledge Hub
      </span>
      /
      <span style={{color: "#1A2CC3"}}>
        Land Safety
      </span>
    </div>
    <span style={{display: "inline-block", background: "#EAF1FB", color: "#1A2CC3", fontSize: "11px", fontWeight: "600", letterSpacing: ".8px", padding: "5px 11px", borderRadius: "4px"}}>
      LAND SAFETY · 8 MIN READ
    </span>
    <h1 style={{margin: "16px 0 0", fontSize: "clamp(28px,4vw,42px)", fontWeight: "700", color: "#0B1030", lineHeight: "1.1", letterSpacing: "-.6px"}}>
      How to verify a title deed before you buy land in Kenya
    </h1>
    <p style={{margin: "18px 0 0", fontSize: "18px", color: "#4B564F", lineHeight: "1.6"}}>
      Title fraud is the single biggest risk in Kenyan land transactions. Here is the exact sequence of checks — and who should run them — before you commit.
    </p>
    <div style={{display: "flex", alignItems: "center", gap: "12px", margin: "24px 0 0", paddingBottom: "26px", borderBottom: "1px solid #E8EFF8"}}>
      <div style={{width: "42px", height: "42px", borderRadius: "50%", background: "#02095B", color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px"}}>
        OS
      </div>
      <div>
        <div style={{fontSize: "14px", fontWeight: "600", color: "#0B1030"}}>
          Oppenhaus Standards Team
        </div>
        <div style={{fontSize: "12.5px", color: "#7484AE"}}>
          Updated June 2026
        </div>
      </div>
    </div>
  </div>
  <div className="pad-x" style={{maxWidth: "760px", margin: "0 auto"}}>
    <div style={{position: "relative", height: "340px", background: "#02095B", borderRadius: "14px", overflow: "hidden", margin: "28px 0"}}>
      <ImageSlot id="article-hero" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
    </div>
    <div style={{fontSize: "17px", color: "#2A3340", lineHeight: "1.8"}}>
      <div style={{background: "#EAF1FB", border: "1px solid #D7E3F4", borderRadius: "14px", padding: "24px 28px", margin: "0 0 30px"}}>
        <div style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", fontWeight: "600", marginBottom: "14px"}}>
          KEY TAKEAWAYS
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "11px"}}>
          <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.4" style={{flex: "none", marginTop: "3px"}}>
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
            <span style={{fontSize: "15px", color: "#1D2522", lineHeight: "1.5"}}>
              Always run an 
              <strong>
                official registry search
              </strong>
               — never trust a seller&apos;s copy of a title.
            </span>
          </div>
          <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.4" style={{flex: "none", marginTop: "3px"}}>
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
            <span style={{fontSize: "15px", color: "#1D2522", lineHeight: "1.5"}}>
              Have a 
              <strong>
                registered surveyor
              </strong>
               confirm the beacons match the title before you pay.
            </span>
          </div>
          <div style={{display: "flex", gap: "11px", alignItems: "flex-start"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.4" style={{flex: "none", marginTop: "3px"}}>
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
            <span style={{fontSize: "15px", color: "#1D2522", lineHeight: "1.5"}}>
              Verify the seller&apos;s 
              <strong>
                identity and capacity
              </strong>
               — including spousal or board consent.
            </span>
          </div>
        </div>
      </div>
      <p style={{margin: "0 0 22px"}}>
        Buying land in Kenya can be one of the soundest long-term decisions you make — or one of the most costly. The difference almost always comes down to diligence done 
        <em>
          before
        </em>
         money moves. Below is the process our vetted lawyers and surveyors follow on every transaction.
      </p>
      <h2 style={{fontSize: "24px", fontWeight: "700", color: "#0B1030", margin: "34px 0 14px", letterSpacing: "-.3px"}}>
        1. Start with an official search
      </h2>
      <p style={{margin: "0 0 22px"}}>
        An official search at the relevant land registry confirms the registered owner, the size of the parcel, and any encumbrances such as charges or cautions. This is the foundation — never proceed on a seller&apos;s copy of a title alone.
      </p>
      <blockquote style={{margin: "28px 0", padding: "18px 24px", borderLeft: "3px solid #1A2CC3", background: "#EAF1FB", borderRadius: "0 10px 10px 0", fontSize: "17px", color: "#1D2522", fontStyle: "italic"}}>
        &quot;A title that cannot survive an official search is not a title worth buying — no matter how attractive the price.&quot;
      </blockquote>
      <h2 style={{fontSize: "24px", fontWeight: "700", color: "#0B1030", margin: "34px 0 14px", letterSpacing: "-.3px"}}>
        2. Confirm the boundaries on the ground
      </h2>
      <p style={{margin: "0 0 22px"}}>
        A registered surveyor should confirm that the beacons match the registry map and that the parcel you are viewing is the parcel on the title. Boundary disputes are common and entirely avoidable with a proper survey.
      </p>
      <h2 style={{fontSize: "24px", fontWeight: "700", color: "#0B1030", margin: "34px 0 14px", letterSpacing: "-.3px"}}>
        3. Verify the seller&apos;s identity and capacity
      </h2>
      <p style={{margin: "0 0 22px"}}>
        Confirm the seller is who they claim to be and has the legal capacity to sell — including spousal consent and, for company or estate land, the right board or court approvals. Your lawyer leads here.
      </p>
      <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", padding: "24px 26px", margin: "30px 0"}}>
        <div style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", fontWeight: "600", marginBottom: "12px"}}>
          THE EXPERTS YOU NEED FOR THIS
        </div>
        <div style={{display: "flex", gap: "10px", flexWrap: "wrap"}}>
          <button className="opp-btn" onClick={goDirectory} style={{background: "#EAF1FB", color: "#02095B", padding: "10px 16px", borderRadius: "8px", fontSize: "13.5px", fontWeight: "600"}}>
            Real Estate Lawyer
          </button>
          <button className="opp-btn" onClick={goDirectory} style={{background: "#EAF1FB", color: "#02095B", padding: "10px 16px", borderRadius: "8px", fontSize: "13.5px", fontWeight: "600"}}>
            Surveyor
          </button>
          <button className="opp-btn" onClick={goDirectory} style={{background: "#EAF1FB", color: "#02095B", padding: "10px 16px", borderRadius: "8px", fontSize: "13.5px", fontWeight: "600"}}>
            Valuer
          </button>
        </div>
      </div>
      <p style={{margin: "0 0 22px"}}>
        Work through these steps in order, with vetted professionals at each stage, and you remove almost all of the avoidable risk from a land purchase. When you&apos;re ready, Oppenhaus can introduce you to the right experts.
      </p>
    </div>
  </div>
  <div className="pad-x" style={{maxWidth: "760px", margin: "36px auto 0"}}>
    <div style={{background: "#02095B", borderRadius: "14px", padding: "30px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", flexWrap: "wrap"}}>
      <div>
        <h3 style={{margin: "0", color: "#fff", fontSize: "20px", fontWeight: "700"}}>
          Ready to buy land safely?
        </h3>
        <p style={{margin: "7px 0 0", color: "#CAD4F2", fontSize: "14px"}}>
          We&apos;ll match you to a vetted lawyer and surveyor — free.
        </p>
      </div>
      <button className="opp-btn" onClick={goRequest} style={{background: "#A5D7FC", color: "#02095B", padding: "13px 24px", borderRadius: "8px", fontSize: "14px", fontWeight: "600", letterSpacing: ".4px", whiteSpace: "nowrap"}}>
        Request an Expert
      </button>
    </div>
  </div>
</article>
<section className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
  <h2 className="sec-h2" style={{margin: "0 0 24px", fontWeight: "700", color: "#0B1030", letterSpacing: "-.4px", fontSize: "24px"}}>
    Related guides
  </h2>
  <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: "20px"}}>
    {guides.map((g, __i) => (
      <React.Fragment key={__i}>
        <div className="opp-card" onClick={goArticle} style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", overflow: "hidden", cursor: "pointer"}}>
          <div style={{position: "relative", height: "140px", background: "#02095B"}}>
            <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(2,9,91,.2),rgba(2,9,91,.55))"}}></div>
            <span style={{position: "absolute", left: "14px", top: "14px", background: "#1A2CC3", color: "#fff", fontSize: "10px", fontWeight: "600", letterSpacing: ".6px", padding: "4px 9px", borderRadius: "3px"}}>
              {g.tag}
            </span>
          </div>
          <div style={{padding: "18px 20px 20px"}}>
            <h3 style={{margin: "0", fontSize: "16px", fontWeight: "600", color: "#0B1030", lineHeight: "1.3"}}>
              {g.title}
            </h3>
            <div style={{marginTop: "10px", fontSize: "12px", color: "#7484AE"}}>
              {g.read}
            </div>
          </div>
        </div>
      </React.Fragment>
    ))}
  </div>
</section>
    </div>
  );
}
