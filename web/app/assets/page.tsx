"use client";
import React from "react";
import { useRouter } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";

export default function AssetsPage() {
  const router = useRouter();
  const goGroup = () => router.push("/group");
  const goContact = () => router.push("/contact");

  return (
    <div className="pg">
<section style={{position: "relative", background: "#02095B", color: "#F4F8FE", overflow: "hidden"}}>
  <ImageSlot id="assets-hero" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" fit="cover" placeholder="" />
  <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(2,9,91,.82),rgba(2,9,91,.95))"}}></div>
  <div className="hero-pad" style={{position: "relative", maxWidth: "1180px", margin: "0 auto", paddingTop: "64px", paddingBottom: "64px"}}>
    <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#8E9BD0", marginBottom: "18px"}}>
      <span className="opp-link" onClick={goGroup} style={{color: "#8E9BD0"}}>
        Oppenhaus Group
      </span>
      /
      <span style={{color: "#CAD4F2"}}>
        Assets
      </span>
    </div>
    <div style={{display: "inline-flex", alignItems: "center", gap: "9px", color: "#A5D7FC", fontSize: "12px", letterSpacing: "2.6px", marginBottom: "18px"}}>
      <span style={{width: "26px", height: "1px", background: "#1A2CC3"}}></span>
      THE PHYSICAL ARM
    </div>
    <h1 className="hero-h1" style={{margin: "0", color: "#FFFFFF", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.5px", maxWidth: "780px"}}>
      Real assets, built and held for the long game.
    </h1>
    <p style={{margin: "20px 0 0", color: "#CAD4F2", fontSize: "clamp(15px,1.7vw,18px)", lineHeight: "1.6", maxWidth: "640px"}}>
      Oppenhaus Group acquires land, develops property and holds income-generating assets across Kenya and Africa — the tangible foundation beneath the digital trust layer.
    </p>
  </div>
</section>
<section className="pad-x" style={{background: "#03082E", borderBottom: "1px solid #0E1660", paddingTop: "30px", paddingBottom: "30px"}}>
  <div className="trust-strip" style={{maxWidth: "1180px", margin: "0 auto"}}>
    <div>
      <div style={{color: "#A5D7FC", fontSize: "30px", fontWeight: "700"}}>
        12
      </div>
      <div style={{color: "#8E9BD0", fontSize: "12px", letterSpacing: ".6px"}}>
        Land sites secured
      </div>
    </div>
    <div>
      <div style={{color: "#A5D7FC", fontSize: "30px", fontWeight: "700"}}>
        KES 4.6B
      </div>
      <div style={{color: "#8E9BD0", fontSize: "12px", letterSpacing: ".6px"}}>
        Assets under development
      </div>
    </div>
    <div>
      <div style={{color: "#A5D7FC", fontSize: "30px", fontWeight: "700"}}>
        8
      </div>
      <div style={{color: "#8E9BD0", fontSize: "12px", letterSpacing: ".6px"}}>
        Active projects
      </div>
    </div>
    <div>
      <div style={{color: "#A5D7FC", fontSize: "30px", fontWeight: "700"}}>
        4
      </div>
      <div style={{color: "#8E9BD0", fontSize: "12px", letterSpacing: ".6px"}}>
        Operational 
        &
         held
      </div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1240px", margin: "0 auto"}}>
  <div style={{marginBottom: "32px"}}>
    <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "12px"}}>
      ASSET PILLARS
    </div>
    <h2 className="sec-h2" style={{margin: "0", fontWeight: "700", color: "#0B1030", letterSpacing: "-.4px"}}>
      Where we build value
    </h2>
  </div>
  <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "20px"}}>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", overflow: "hidden"}}>
      <div style={{position: "relative", height: "170px", background: "#02095B"}}>
        <ImageSlot id="asset2-land" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,transparent,rgba(2,9,91,.5))"}}></div>
      </div>
      <div style={{padding: "20px 22px"}}>
        <h3 style={{margin: "0", fontSize: "18px", fontWeight: "700", color: "#0B1030"}}>
          Land 
          &
           development
        </h3>
        <p style={{fontSize: "13.5px", color: "#5C665F", lineHeight: "1.6", margin: "8px 0 0"}}>
          Strategically banked land and master-planned development in high-growth corridors.
        </p>
      </div>
    </div>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", overflow: "hidden"}}>
      <div style={{position: "relative", height: "170px", background: "#02095B"}}>
        <ImageSlot id="asset2-apt" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,transparent,rgba(2,9,91,.5))"}}></div>
      </div>
      <div style={{padding: "20px 22px"}}>
        <h3 style={{margin: "0", fontSize: "18px", fontWeight: "700", color: "#0B1030"}}>
          Furnished apartments
        </h3>
        <p style={{fontSize: "13.5px", color: "#5C665F", lineHeight: "1.6", margin: "8px 0 0"}}>
          Income-generating, professionally managed residences for residents and investors.
        </p>
      </div>
    </div>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", overflow: "hidden"}}>
      <div style={{position: "relative", height: "170px", background: "#02095B"}}>
        <ImageSlot id="asset2-housing" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,transparent,rgba(2,9,91,.5))"}}></div>
      </div>
      <div style={{padding: "20px 22px"}}>
        <h3 style={{margin: "0", fontSize: "18px", fontWeight: "700", color: "#0B1030"}}>
          Affordable housing
        </h3>
        <p style={{fontSize: "13.5px", color: "#5C665F", lineHeight: "1.6", margin: "8px 0 0"}}>
          Quality homes at scale — addressing Africa&apos;s structural housing demand.
        </p>
      </div>
    </div>
    <div className="opp-card" style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "12px", overflow: "hidden"}}>
      <div style={{position: "relative", height: "170px", background: "#02095B"}}>
        <ImageSlot id="asset2-community" style={{position: "absolute", inset: "0", width: "100%", height: "100%"}} shape="rect" placeholder="" />
        <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg,transparent,rgba(2,9,91,.5))"}}></div>
      </div>
      <div style={{padding: "20px 22px"}}>
        <h3 style={{margin: "0", fontSize: "18px", fontWeight: "700", color: "#0B1030"}}>
          Community 
          &
           lifestyle
        </h3>
        <p style={{fontSize: "13.5px", color: "#5C665F", lineHeight: "1.6", margin: "8px 0 0"}}>
          Senior living, retreat cabins and commercial space that build community.
        </p>
      </div>
    </div>
  </div>
</section>
<section style={{background: "#EAF1FB", borderTop: "1px solid #D7E3F4"}}>
  <div className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
    <div style={{marginBottom: "30px"}}>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "12px"}}>
        DEVELOPMENT PIPELINE
      </div>
      <h2 className="sec-h2" style={{margin: "0", fontWeight: "700", color: "#0B1030", letterSpacing: "-.4px"}}>
        A disciplined, staged pipeline
      </h2>
    </div>
    <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "18px 22px", gap: "12px"}}>
        <div style={{display: "flex", alignItems: "center", gap: "14px"}}>
          <span style={{width: "36px", height: "36px", borderRadius: "9px", background: "#EAF1FB", color: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "13px"}}>
            01
          </span>
          <span style={{fontSize: "15.5px", color: "#0B1030", fontWeight: "500"}}>
            Land secured 
            &
             verified
          </span>
        </div>
        <span style={{fontSize: "12.5px", color: "#1A2CC3", fontWeight: "600", letterSpacing: ".5px"}}>
          12 sites
        </span>
      </div>
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "18px 22px", gap: "12px"}}>
        <div style={{display: "flex", alignItems: "center", gap: "14px"}}>
          <span style={{width: "36px", height: "36px", borderRadius: "9px", background: "#EAF1FB", color: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "13px"}}>
            02
          </span>
          <span style={{fontSize: "15.5px", color: "#0B1030", fontWeight: "500"}}>
            In design 
            &
             approvals
          </span>
        </div>
        <span style={{fontSize: "12.5px", color: "#1A2CC3", fontWeight: "600", letterSpacing: ".5px"}}>
          5 projects
        </span>
      </div>
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "18px 22px", gap: "12px"}}>
        <div style={{display: "flex", alignItems: "center", gap: "14px"}}>
          <span style={{width: "36px", height: "36px", borderRadius: "9px", background: "#EAF1FB", color: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "13px"}}>
            03
          </span>
          <span style={{fontSize: "15.5px", color: "#0B1030", fontWeight: "500"}}>
            Under construction
          </span>
        </div>
        <span style={{fontSize: "12.5px", color: "#1A2CC3", fontWeight: "600", letterSpacing: ".5px"}}>
          3 projects
        </span>
      </div>
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "18px 22px", gap: "12px"}}>
        <div style={{display: "flex", alignItems: "center", gap: "14px"}}>
          <span style={{width: "36px", height: "36px", borderRadius: "9px", background: "#02095B", color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "13px"}}>
            04
          </span>
          <span style={{fontSize: "15.5px", color: "#0B1030", fontWeight: "500"}}>
            Operational 
            &
             held
          </span>
        </div>
        <span style={{fontSize: "12.5px", color: "#1A2CC3", fontWeight: "600", letterSpacing: ".5px"}}>
          4 assets
        </span>
      </div>
    </div>
  </div>
</section>
<section className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
  <div className="split-2" style={{alignItems: "center"}}>
    <div>
      <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "3px", marginBottom: "12px"}}>
        PORTFOLIO ALLOCATION
      </div>
      <h2 className="sec-h2" style={{margin: "0", fontWeight: "700", color: "#0B1030", letterSpacing: "-.4px"}}>
        Balanced across the long game
      </h2>
      <p style={{margin: "16px 0 0", fontSize: "15px", color: "#4B564F", lineHeight: "1.65", maxWidth: "440px"}}>
        Capital is deliberately spread across land, income-producing residences and community assets — building resilience through every market cycle.
      </p>
    </div>
    <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "14px", padding: "28px 30px"}}>
      <div style={{display: "flex", height: "18px", borderRadius: "6px", overflow: "hidden", marginBottom: "24px"}}>
        <div style={{width: "38%", background: "#02095B"}}></div>
        <div style={{width: "28%", background: "#1A2CC3"}}></div>
        <div style={{width: "20%", background: "#6E84E8"}}></div>
        <div style={{width: "14%", background: "#A5D7FC"}}></div>
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <span style={{display: "flex", alignItems: "center", gap: "9px", fontSize: "14px", color: "#1D2522"}}>
            <span style={{width: "12px", height: "12px", borderRadius: "3px", background: "#02095B"}}></span>
            Land 
            &
             development
          </span>
          <span style={{fontSize: "14px", fontWeight: "700", color: "#0B1030"}}>
            38%
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <span style={{display: "flex", alignItems: "center", gap: "9px", fontSize: "14px", color: "#1D2522"}}>
            <span style={{width: "12px", height: "12px", borderRadius: "3px", background: "#1A2CC3"}}></span>
            Furnished apartments
          </span>
          <span style={{fontSize: "14px", fontWeight: "700", color: "#0B1030"}}>
            28%
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <span style={{display: "flex", alignItems: "center", gap: "9px", fontSize: "14px", color: "#1D2522"}}>
            <span style={{width: "12px", height: "12px", borderRadius: "3px", background: "#6E84E8"}}></span>
            Affordable housing
          </span>
          <span style={{fontSize: "14px", fontWeight: "700", color: "#0B1030"}}>
            20%
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <span style={{display: "flex", alignItems: "center", gap: "9px", fontSize: "14px", color: "#1D2522"}}>
            <span style={{width: "12px", height: "12px", borderRadius: "3px", background: "#A5D7FC"}}></span>
            Community 
            &
             lifestyle
          </span>
          <span style={{fontSize: "14px", fontWeight: "700", color: "#0B1030"}}>
            14%
          </span>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="pad-x" style={{background: "#02095B", paddingTop: "56px", paddingBottom: "56px", textAlign: "center"}}>
  <div style={{maxWidth: "720px", margin: "0 auto"}}>
    <h2 className="sec-h2" style={{margin: "0", color: "#fff", fontWeight: "700", letterSpacing: "-.4px"}}>
      Invest alongside the long game
    </h2>
    <p style={{margin: "14px auto 24px", color: "#CAD4F2", fontSize: "15px", lineHeight: "1.6", maxWidth: "520px"}}>
      For investment, partnership or land opportunities with Oppenhaus Group, talk to our team.
    </p>
    <div style={{display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap"}}>
      <button className="opp-btn" onClick={goContact} style={{background: "#A5D7FC", color: "#02095B", padding: "14px 26px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "600", letterSpacing: ".4px"}}>
        Investor enquiry
      </button>
      <button className="opp-btn opp-ghost" onClick={goGroup} style={{background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: "13px 26px", borderRadius: "8px", fontSize: "14px", fontWeight: "600", letterSpacing: ".4px"}}>
        About the Group
      </button>
    </div>
  </div>
</section>
    </div>
  );
}
