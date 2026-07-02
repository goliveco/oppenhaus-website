"use client";
import React from "react";
import { useRouter } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";

export default function GroupPage() {
  const router = useRouter();
  const goHome = () => router.push("/");
  const goRequest = () => router.push("/request");

  return (
    <div className="pg">
<section style={{position: "relative", background: "#03082E", overflow: "hidden"}}>
  <ImageSlot id="group-hero" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
  <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(11,44,34,.82),rgba(11,44,34,.95))"}}></div>
  <div className="hero-pad" style={{position: "relative", maxWidth: "1180px", margin: "0 auto", paddingTop: "80px", paddingBottom: "88px"}}>
    <div style={{display: "flex", alignItems: "center", gap: "10px", color: "#A5D7FC", fontSize: "12px", letterSpacing: "3px", marginBottom: "22px"}}>
      <span style={{width: "26px", height: "1px", background: "#1A2CC3"}}></span>
      OPPENHAUS GROUP
    </div>
    <h1 className="hero-h1" style={{margin: "0", color: "#F4F8FE", fontWeight: "600", lineHeight: "1.06", maxWidth: "920px"}}>
      Building Africa&apos;s Long-Game Real Estate Ecosystem
    </h1>
    <p style={{margin: "22px 0 0", color: "#CAD4F2", fontSize: "clamp(15px,1.8vw,19px)", lineHeight: "1.6", maxWidth: "720px", fontWeight: "400"}}>
      We acquire land, develop assets and build the trust infrastructure that lets people invest in African real estate with confidence — across generations, not quarters.
    </p>
    <div style={{display: "flex", gap: "16px", marginTop: "32px", flexWrap: "wrap"}}>
      <button className="opp-btn" style={{background: "#1A2CC3", color: "#FFFFFF", padding: "14px 26px", borderRadius: "5px", fontSize: "14.5px", fontWeight: "600", letterSpacing: ".5px", whiteSpace: "nowrap"}}>
        Investor enquiry
      </button>
      <button className="opp-btn opp-ghost" onClick={goHome} style={{background: "transparent", color: "#F4F8FE", border: "1px solid #2E3C9C", padding: "13px 26px", borderRadius: "5px", fontSize: "14px", fontWeight: "500", letterSpacing: ".5px", whiteSpace: "nowrap"}}>
        Visit the directory
      </button>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1100px", margin: "0 auto", textAlign: "center"}}>
  <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "18px"}}>
    PURPOSE 
    &
     VISION
  </div>
  <h2 style={{margin: "0 auto", fontSize: "clamp(24px,3.2vw,38px)", fontWeight: "600", color: "#0B1030", lineHeight: "1.35", maxWidth: "880px"}}>
    Real estate is the longest game there is. We build, hold and protect assets so that families, investors and communities can build lasting wealth on solid ground.
  </h2>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4", borderBottom: "1px solid #D7E3F4"}}>
  <div className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
    <div style={{textAlign: "center", marginBottom: "40px"}}>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "12px"}}>
        GROUP STRUCTURE
      </div>
      <h2 className="sec-h2" style={{margin: "0", fontWeight: "700", letterSpacing: "-.4px", color: "#0B1030"}}>
        One ecosystem, two reinforcing arms
      </h2>
    </div>
    <div className="group-tri">
      <div style={{background: "#02095B", borderRadius: "12px", padding: "34px 32px", color: "#F4F8FE"}}>
        <div style={{fontSize: "11px", letterSpacing: "2px", color: "#1A2CC3", marginBottom: "12px"}}>
          PHYSICAL ARM
        </div>
        <h3 style={{margin: "0", fontSize: "23px", fontWeight: "600"}}>
          Oppenhaus Group
        </h3>
        <p style={{fontSize: "14px", color: "#CAD4F2", lineHeight: "1.6", margin: "12px 0 18px", fontWeight: "400"}}>
          Land, development, furnished apartments and community assets. The engine that builds and holds real estate for the long term.
        </p>
        <div style={{display: "flex", flexDirection: "column", gap: "9px", fontSize: "13.5px", color: "#DCE7FB"}}>
          <span>
            · Land acquisition 
            &
             banking
          </span>
          <span>
            · Development 
            &
             construction
          </span>
          <span>
            · Asset ownership 
            &
             management
          </span>
        </div>
      </div>
      <div className="group-tri-plus" style={{display: "flex", alignItems: "center", justifyContent: "center", padding: "0 22px"}}>
        <div style={{width: "46px", height: "46px", borderRadius: "50%", background: "#1A2CC3", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px"}}>
          +
        </div>
      </div>
      <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", padding: "34px 32px", color: "#0B1030"}}>
        <div style={{fontSize: "11px", letterSpacing: "2px", color: "#1A2CC3", marginBottom: "12px"}}>
          DIGITAL ARM
        </div>
        <h3 style={{margin: "0", fontSize: "23px", fontWeight: "600"}}>
          Oppenhaus Digital
        </h3>
        <p style={{fontSize: "14px", color: "#4B564F", lineHeight: "1.6", margin: "12px 0 18px"}}>
          The vetted expert directory and trust platform. The layer that connects people to verified professionals and market intelligence.
        </p>
        <div style={{display: "flex", flexDirection: "column", gap: "9px", fontSize: "13.5px", color: "#3C4842"}}>
          <span>
            · Vetted expert directory
          </span>
          <span>
            · Lead generation 
            &
             introductions
          </span>
          <span>
            · Knowledge, data 
            &
             trust standard
          </span>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
  <div style={{marginBottom: "34px"}}>
    <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "12px"}}>
      ASSET PILLARS
    </div>
    <h2 className="sec-h2" style={{margin: "0", fontWeight: "700", letterSpacing: "-.4px", color: "#0B1030"}}>
      Where we build long-term value
    </h2>
  </div>
  <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: "18px"}}>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", overflow: "hidden"}}>
      <div style={{position: "relative", height: "130px", background: "#0A1450"}}>
        <ImageSlot id="asset-land" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,transparent,rgba(10,20,80,.5))"}}></div>
      </div>
      <div style={{padding: "18px 20px 20px"}}>
        <h3 style={{margin: "0", fontSize: "17px", fontWeight: "600", color: "#0B1030"}}>
          Land 
          &
           development
        </h3>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.55", margin: "7px 0 0"}}>
          Strategically banked land and master-planned development across high-growth corridors.
        </p>
      </div>
    </div>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", overflow: "hidden"}}>
      <div style={{position: "relative", height: "130px", background: "#0A1450"}}>
        <ImageSlot id="asset-apt" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,transparent,rgba(10,20,80,.5))"}}></div>
      </div>
      <div style={{padding: "18px 20px 20px"}}>
        <h3 style={{margin: "0", fontSize: "17px", fontWeight: "600", color: "#0B1030"}}>
          Furnished apartments
        </h3>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.55", margin: "7px 0 0"}}>
          Income-generating, professionally managed residences for residents and investors.
        </p>
      </div>
    </div>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", overflow: "hidden"}}>
      <div style={{position: "relative", height: "130px", background: "#0A1450"}}>
        <ImageSlot id="asset-housing" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,transparent,rgba(10,20,80,.5))"}}></div>
      </div>
      <div style={{padding: "18px 20px 20px"}}>
        <h3 style={{margin: "0", fontSize: "17px", fontWeight: "600", color: "#0B1030"}}>
          Affordable housing
        </h3>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.55", margin: "7px 0 0"}}>
          Quality homes at scale — addressing Africa&apos;s structural housing demand.
        </p>
      </div>
    </div>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", overflow: "hidden"}}>
      <div style={{position: "relative", height: "130px", background: "#0A1450"}}>
        <ImageSlot id="asset-community" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,transparent,rgba(10,20,80,.5))"}}></div>
      </div>
      <div style={{padding: "18px 20px 20px"}}>
        <h3 style={{margin: "0", fontSize: "17px", fontWeight: "600", color: "#0B1030"}}>
          Community 
          &
           lifestyle
        </h3>
        <p style={{fontSize: "13px", color: "#5C665F", lineHeight: "1.55", margin: "7px 0 0"}}>
          Senior living, retreat cabins, padel parks and commercial space that build community.
        </p>
      </div>
    </div>
  </div>
</section>
<section style={{background: "#02095B", color: "#F4F8FE"}}>
  <div className="sec-pad split-2" style={{maxWidth: "1180px", margin: "0 auto"}}>
    <div>
      <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "3px", marginBottom: "14px"}}>
        PHYSICAL ASSET PIPELINE
      </div>
      <h2 className="sec-h2" style={{margin: "0", fontWeight: "700", letterSpacing: "-.4px", color: "#F4F8FE", lineHeight: "1.15"}}>
        A disciplined, staged pipeline
      </h2>
      <p style={{fontSize: "15px", color: "#CAD4F2", lineHeight: "1.6", margin: "16px 0 26px", fontWeight: "400"}}>
        Every project moves through the same gates — land secured, due diligence cleared, design and BOQ locked, then built and held. No shortcuts on the long game.
      </p>
      <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "8px", padding: "15px 18px"}}>
          <span style={{fontSize: "14.5px"}}>
            Land secured 
            &
             verified
          </span>
          <span style={{fontSize: "12px", color: "#1A2CC3", letterSpacing: ".5px"}}>
            12 sites
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "8px", padding: "15px 18px"}}>
          <span style={{fontSize: "14.5px"}}>
            In design 
            &
             approvals
          </span>
          <span style={{fontSize: "12px", color: "#1A2CC3", letterSpacing: ".5px"}}>
            5 projects
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "8px", padding: "15px 18px"}}>
          <span style={{fontSize: "14.5px"}}>
            Under construction
          </span>
          <span style={{fontSize: "12px", color: "#1A2CC3", letterSpacing: ".5px"}}>
            3 projects
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "8px", padding: "15px 18px"}}>
          <span style={{fontSize: "14.5px"}}>
            Operational 
            &
             held
          </span>
          <span style={{fontSize: "12px", color: "#1A2CC3", letterSpacing: ".5px"}}>
            4 assets
          </span>
        </div>
      </div>
    </div>
    <div>
      <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "3px", marginBottom: "14px"}}>
        DIGITAL TRUST LAYER
      </div>
      <h2 className="sec-h2" style={{margin: "0", fontWeight: "700", letterSpacing: "-.4px", color: "#F4F8FE", lineHeight: "1.15"}}>
        Trust, made measurable
      </h2>
      <p style={{fontSize: "15px", color: "#CAD4F2", lineHeight: "1.6", margin: "16px 0 26px", fontWeight: "400"}}>
        The directory is more than a marketing front — it&apos;s how the Group operationalises trust, sources diligence, and builds proprietary market intelligence.
      </p>
      <div className="trust-strip">
        <div>
          <div style={{color: "#1A2CC3", fontSize: "30px", fontWeight: "700"}}>
            1,240+
          </div>
          <div style={{color: "#8E9BD0", fontSize: "12px", letterSpacing: ".6px"}}>
            Vetted experts
          </div>
        </div>
        <div>
          <div style={{color: "#1A2CC3", fontSize: "30px", fontWeight: "700"}}>
            38k
          </div>
          <div style={{color: "#8E9BD0", fontSize: "12px", letterSpacing: ".6px"}}>
            Monthly searches
          </div>
        </div>
        <div>
          <div style={{color: "#1A2CC3", fontSize: "30px", fontWeight: "700"}}>
            47
          </div>
          <div style={{color: "#8E9BD0", fontSize: "12px", letterSpacing: ".6px"}}>
            Counties covered
          </div>
        </div>
      </div>
      <div style={{marginTop: "26px", background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "10px", padding: "20px 22px"}}>
        <div style={{color: "#A5D7FC", fontSize: "11px", letterSpacing: "2px", marginBottom: "8px"}}>
          KNOWLEDGE, DATA 
          &
           MARKET INTELLIGENCE
        </div>
        <p style={{margin: "0", fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.6", fontWeight: "400"}}>
          Search demand, transaction patterns and expert activity feed a unique view of where African real estate is heading next.
        </p>
      </div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
  <div style={{textAlign: "center", maxWidth: "640px", margin: "0 auto 38px"}}>
    <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "12px"}}>
      INVESTOR CONFIDENCE
    </div>
    <h2 className="sec-h2" style={{margin: "0", fontWeight: "700", letterSpacing: "-.4px", color: "#0B1030"}}>
      Built to be trusted with capital
    </h2>
  </div>
  <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "18px"}}>
    <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "26px 24px"}}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="1.7">
        <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
        <path d="M9 12l2 2 4-4"></path>
      </svg>
      <h3 style={{margin: "16px 0 8px", fontSize: "17px", fontWeight: "600", color: "#0B1030"}}>
        Verified everything
      </h3>
      <p style={{margin: "0", fontSize: "13.5px", color: "#5C665F", lineHeight: "1.6"}}>
        Land titles, partners and professionals are verified before capital is committed.
      </p>
    </div>
    <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "26px 24px"}}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="1.7">
        <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"></path>
      </svg>
      <h3 style={{margin: "16px 0 8px", fontSize: "17px", fontWeight: "600", color: "#0B1030"}}>
        Hold, not flip
      </h3>
      <p style={{margin: "0", fontSize: "13.5px", color: "#5C665F", lineHeight: "1.6"}}>
        We build to own and operate, aligning our interests with long-term investors.
      </p>
    </div>
    <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "26px 24px"}}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="1.7">
        <path d="M3 3v18h18"></path>
        <path d="M7 14l4-4 3 3 5-6"></path>
      </svg>
      <h3 style={{margin: "16px 0 8px", fontSize: "17px", fontWeight: "600", color: "#0B1030"}}>
        Transparent reporting
      </h3>
      <p style={{margin: "0", fontSize: "13.5px", color: "#5C665F", lineHeight: "1.6"}}>
        Staged milestones and clear reporting from land through to operation.
      </p>
    </div>
  </div>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4"}}>
  <div className="sec-pad split-2" style={{maxWidth: "1180px", margin: "0 auto", alignItems: "start"}}>
    <div>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "18px"}}>
        LEADERSHIP 
        &
         GOVERNANCE
      </div>
      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px"}}>
        <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "18px"}}>
          <ImageSlot id="leader-1" style={{width: "100%", height: "120px", display: "block"}} shape="rounded" radius={8} placeholder="" />
          <div style={{marginTop: "12px", fontSize: "15px", fontWeight: "600", color: "#0B1030"}}>
            Leadership name
          </div>
          <div style={{fontSize: "12.5px", color: "#7B857D", marginTop: "2px"}}>
            Group Chief Executive
          </div>
        </div>
        <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "18px"}}>
          <ImageSlot id="leader-2" style={{width: "100%", height: "120px", display: "block"}} shape="rounded" radius={8} placeholder="" />
          <div style={{marginTop: "12px", fontSize: "15px", fontWeight: "600", color: "#0B1030"}}>
            Leadership name
          </div>
          <div style={{fontSize: "12.5px", color: "#7B857D", marginTop: "2px"}}>
            Head of Development
          </div>
        </div>
      </div>
      <p style={{fontSize: "13px", color: "#7B857D", lineHeight: "1.6", margin: "16px 0 0"}}>
        Full board, advisory and governance profiles to be added. Oppenhaus Group operates to institutional governance standards.
      </p>
    </div>
    <div>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "18px"}}>
        NEWS 
        &
         INSIGHTS
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
        <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "18px 20px", cursor: "pointer"}}>
          <div style={{fontSize: "11.5px", color: "#1A2CC3", letterSpacing: ".5px"}}>
            MARKET INTELLIGENCE · 2026
          </div>
          <h3 style={{margin: "6px 0 0", fontSize: "16px", fontWeight: "600", color: "#0B1030", lineHeight: "1.3"}}>
            Where Nairobi&apos;s next growth corridors are forming
          </h3>
        </div>
        <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "18px 20px", cursor: "pointer"}}>
          <div style={{fontSize: "11.5px", color: "#1A2CC3", letterSpacing: ".5px"}}>
            COMPANY · 2026
          </div>
          <h3 style={{margin: "6px 0 0", fontSize: "16px", fontWeight: "600", color: "#0B1030", lineHeight: "1.3"}}>
            Oppenhaus crosses 1,200 vetted experts on the directory
          </h3>
        </div>
        <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "18px 20px", cursor: "pointer"}}>
          <div style={{fontSize: "11.5px", color: "#1A2CC3", letterSpacing: ".5px"}}>
            DEVELOPMENT · 2026
          </div>
          <h3 style={{margin: "6px 0 0", fontSize: "16px", fontWeight: "600", color: "#0B1030", lineHeight: "1.3"}}>
            Breaking ground on our first furnished-living community
          </h3>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="pad-x" style={{background: "#03082E", paddingTop: "60px", paddingBottom: "60px"}}>
  <div style={{maxWidth: "880px", margin: "0 auto", textAlign: "center"}}>
    <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "3px", marginBottom: "16px"}}>
      CONTACT 
      &
       INVESTOR ENQUIRY
    </div>
    <h2 className="sec-h2" style={{margin: "0", color: "#F4F8FE", fontWeight: "600"}}>
      Let&apos;s build the long game together
    </h2>
    <p style={{margin: "16px auto 28px", color: "#CAD4F2", fontSize: "15.5px", lineHeight: "1.6", maxWidth: "560px", fontWeight: "400"}}>
      For investment, partnership or land opportunities with Oppenhaus Group, get in touch with our team.
    </p>
    <div style={{display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap"}}>
      <button className="opp-btn" onClick={goRequest} style={{background: "#1A2CC3", color: "#FFFFFF", padding: "14px 28px", borderRadius: "5px", fontSize: "14.5px", fontWeight: "600", letterSpacing: ".5px"}}>
        Investor enquiry
      </button>
      <button className="opp-btn opp-ghost" onClick={goRequest} style={{background: "transparent", color: "#F4F8FE", border: "1px solid #2E3C9C", padding: "13px 28px", borderRadius: "5px", fontSize: "14px", fontWeight: "500", letterSpacing: ".5px"}}>
        Contact the team
      </button>
    </div>
  </div>
</section>
    </div>
  );
}
