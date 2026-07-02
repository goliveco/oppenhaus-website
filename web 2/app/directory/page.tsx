"use client";
import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import SearchPill from "@/components/SearchPill";
import { CATEGORY_DEFS, EXPERTS, FEATURED_PROFILE_SLUG, type Expert } from "@/lib/data";

export default function DirectoryPage() {
  return (
    <Suspense fallback={null}>
      <DirectoryInner />
    </Suspense>
  );
}

function DirectoryInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("cat") || "All";
  const searchQuery = searchParams.get("q") || "";
  const [activeSort, setActiveSort] = useState("Relevance");

  // Experts come from the server, which enforces the 5-free paywall per
  // account and returns the full list only for active subscribers.
  const q = searchQuery.trim().toLowerCase();
  const localFallback = (activeCat === "All" ? EXPERTS : EXPERTS.filter((e) => e.cat === activeCat)).filter(
    (e) => !q || (e.name + " " + e.cat + " " + e.loc + " " + e.bestFor + " " + e.specs.join(" ")).toLowerCase().includes(q)
  );
  const [serverData, setServerData] = useState<{ experts: Expert[]; total: number; locked: boolean } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (activeCat !== "All") params.set("cat", activeCat);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    let cancelled = false;
    fetch(`/api/experts?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => { if (!cancelled && Array.isArray(d.experts)) setServerData(d); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [activeCat, searchQuery]);

  function setParam(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (v == null) params.delete(k);
      else params.set(k, v);
    });
    const qs = params.toString();
    router.push(qs ? `/directory?${qs}` : "/directory");
  }

  const goHome = () => router.push("/");
  const goRequest = () => router.push("/request");
  const goCheckoutSeeker = () => router.push("/checkout?plan=seeker");
  const clearSearch = () => setParam({ q: null });
  const clearCat = () => setParam({ cat: null });
  const clearAll = () => router.push("/directory");

  const shown = serverData?.experts ?? localFallback.slice(0, 5);
  const resultCount = serverData?.total ?? localFallback.length;
  const noResults = resultCount === 0;
  const hasQuery = !!q;
  const hasCatFilter = activeCat !== "All";
  const hasActiveFilters = hasQuery || hasCatFilter;
  const visibleExperts = shown.map((ex) => ({ ...ex, onView: () => router.push(`/experts/${FEATURED_PROFILE_SLUG}`) }));
  const hasLocked = serverData ? serverData.locked : localFallback.length > 5;

  const catTabs = ["All", ...CATEGORY_DEFS.map((c) => c[0])].map((name) => {
    const active = name === activeCat;
    return {
      name,
      onClick: () => setParam({ cat: name === "All" ? null : name }),
      bg: active ? "#02095B" : "#FFFFFF",
      fg: active ? "#F4F8FE" : "#3C4842",
      borderCol: active ? "#02095B" : "#C2D2E8",
      weight: active ? "600" : "400",
    };
  });

  const sortOpts = ["Relevance", "Rating", "Experience", "Newest"].map((name) => {
    const active = name === activeSort;
    return {
      name,
      onClick: () => setActiveSort(name),
      bg: active ? "#02095B" : "transparent",
      fg: active ? "#F4F8FE" : "#5C665F",
      weight: active ? "600" : "400",
    };
  });

  return (
    <div className="pg">
<section className="pad-x" style={{background: "#02095B", color: "#F4F8FE", paddingTop: "26px", paddingBottom: "28px"}}>
  <div style={{maxWidth: "1240px", margin: "0 auto"}}>
    <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#8E9BD0", marginBottom: "12px"}}>
      <span className="opp-link" onClick={goHome} style={{color: "#8E9BD0"}}>
        Home
      </span>
      /
      <span style={{color: "#CAD4F2"}}>
        Expert Directory
      </span>
    </div>
    <h1 style={{margin: "0 0 18px", fontSize: "clamp(24px,3vw,32px)", fontWeight: "600", color: "#F4F8FE"}}>
      Find a vetted expert
    </h1>
    <SearchPill initialQuery={searchQuery} />
  </div>
</section>
<div className="pad-x" style={{background: "#EAF1FB", borderBottom: "1px solid #D7E3F4", position: "sticky", top: "70px", zIndex: "30"}}>
  <div style={{maxWidth: "1240px", margin: "0 auto", display: "flex", gap: "6px", overflowX: "auto", paddingTop: "12px", paddingBottom: "12px"}}>
    {catTabs.map((tab, __i) => (
      <React.Fragment key={__i}>
        <span className="opp-tab" onClick={tab.onClick} style={{whiteSpace: "nowrap", padding: "8px 15px", borderRadius: "20px", fontSize: "13px", letterSpacing: ".3px", cursor: "pointer", border: `1px solid ${tab.borderCol}`, background: tab.bg, color: tab.fg, fontWeight: tab.weight}}>
          {tab.name}
        </span>
      </React.Fragment>
    ))}
  </div>
</div>
<section className="sec-pad dir-layout" style={{maxWidth: "1240px", margin: "0 auto", paddingTop: "34px", paddingBottom: "60px"}}>
  <aside style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "22px 22px 24px", position: "sticky", top: "140px"}}>
    <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px"}}>
      <span style={{fontSize: "15px", fontWeight: "600", color: "#0B1030"}}>
        Filters
      </span>
      <span className="opp-link" style={{fontSize: "12px", color: "#1A2CC3"}}>
        Reset
      </span>
    </div>
    <div style={{height: "1px", background: "#E8EFF8", margin: "14px 0"}}></div>
    <div style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", marginBottom: "12px"}}>
      LOCATION
    </div>
    <div style={{display: "flex", flexDirection: "column", gap: "10px", fontSize: "13.5px", color: "#3C4842"}}>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="checkbox" defaultChecked style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Nairobi
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="checkbox" style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Mombasa
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="checkbox" style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Kisumu
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="checkbox" style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Kiambu
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="checkbox" style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Nakuru
      </label>
    </div>
    <div style={{height: "1px", background: "#E8EFF8", margin: "18px 0"}}></div>
    <div style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", marginBottom: "12px"}}>
      VETTING LEVEL
    </div>
    <div style={{display: "flex", flexDirection: "column", gap: "10px", fontSize: "13.5px", color: "#3C4842"}}>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="checkbox" style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Verified
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="checkbox" style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Vetted
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="checkbox" defaultChecked style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Preferred Expert
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="checkbox" defaultChecked style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Strategic Partner
      </label>
    </div>
    <div style={{height: "1px", background: "#E8EFF8", margin: "18px 0"}}></div>
    <div style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", marginBottom: "12px"}}>
      YEARS OF EXPERIENCE
    </div>
    <div style={{display: "flex", flexDirection: "column", gap: "10px", fontSize: "13.5px", color: "#3C4842"}}>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="radio" name="exp" defaultChecked style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        Any
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="radio" name="exp" style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        5+ years
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="radio" name="exp" style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        10+ years
      </label>
      <label style={{display: "flex", alignItems: "center", gap: "9px", cursor: "pointer"}}>
        <input type="radio" name="exp" style={{accentColor: "#02095B", width: "15px", height: "15px"}} />
        15+ years
      </label>
    </div>
    <div style={{height: "1px", background: "#E8EFF8", margin: "18px 0"}}></div>
    <div style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", marginBottom: "12px"}}>
      CLIENT TYPE
    </div>
    <div style={{display: "flex", gap: "7px", flexWrap: "wrap"}}>
      <span className="opp-chip" style={{border: "1px solid #C2D2E8", color: "#3C4842", fontSize: "12px", padding: "5px 11px", borderRadius: "18px", cursor: "pointer"}}>
        Individuals
      </span>
      <span className="opp-chip" style={{border: "1px solid #C2D2E8", color: "#3C4842", fontSize: "12px", padding: "5px 11px", borderRadius: "18px", cursor: "pointer"}}>
        Diaspora
      </span>
      <span className="opp-chip" style={{border: "1px solid #C2D2E8", color: "#3C4842", fontSize: "12px", padding: "5px 11px", borderRadius: "18px", cursor: "pointer"}}>
        Investors
      </span>
      <span className="opp-chip" style={{border: "1px solid #C2D2E8", color: "#3C4842", fontSize: "12px", padding: "5px 11px", borderRadius: "18px", cursor: "pointer"}}>
        Institutions
      </span>
      <span className="opp-chip" style={{border: "1px solid #C2D2E8", color: "#3C4842", fontSize: "12px", padding: "5px 11px", borderRadius: "18px", cursor: "pointer"}}>
        Landlords
      </span>
    </div>
    <button className="opp-btn" style={{marginTop: "22px", width: "100%", background: "#02095B", color: "#F4F8FE", padding: "12px", borderRadius: "5px", fontSize: "14px", fontWeight: "600", letterSpacing: ".5px"}}>
      Apply filters
    </button>
  </aside>
  <div>
    <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "14px", marginBottom: "20px"}}>
      <div style={{fontSize: "14px", color: "#5C665F"}}>
        <strong style={{color: "#0B1030", fontWeight: "600"}}>
          {`${resultCount} vetted experts`}
        </strong>
        {` in ${activeCat} · `}
        <span style={{color: "#1A2CC3", fontWeight: "600"}}>
          {hasLocked ? "showing 5 free" : "full access"}
        </span>
      </div>
      <div style={{display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap"}}>
        <div style={{display: "flex", alignItems: "center", gap: "7px"}}>
          <span style={{fontSize: "12.5px", color: "#7B857D"}}>
            Sort:
          </span>
          {sortOpts.map((so, __i) => (
            <React.Fragment key={__i}>
              <span className="opp-tab" onClick={so.onClick} style={{fontSize: "12.5px", cursor: "pointer", padding: "5px 10px", borderRadius: "16px", background: so.bg, color: so.fg, fontWeight: so.weight}}>
                {so.name}
              </span>
            </React.Fragment>
          ))}
        </div>
        <div style={{display: "flex", border: "1px solid #C2D2E8", borderRadius: "6px", overflow: "hidden"}}>
          <span style={{display: "flex", alignItems: "center", gap: "6px", padding: "7px 12px", background: "#02095B", color: "#F4F8FE", fontSize: "12.5px", fontWeight: "600"}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18"></path>
            </svg>
            List
          </span>
          <span style={{display: "flex", alignItems: "center", gap: "6px", padding: "7px 12px", color: "#8A93A8", fontSize: "12.5px"}} title="Coming soon">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 3L3 6v15l6-3 6 3 6-3V3l-6 3-6-3z"></path>
              <path d="M9 3v15M15 6v15"></path>
            </svg>
            Map
          </span>
        </div>
      </div>
    </div>
    {hasActiveFilters && (
      <>
        <div style={{display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "22px"}}>
          <span style={{fontSize: "12px", letterSpacing: ".5px", color: "#8A93A8"}}>
            ACTIVE:
          </span>
          {hasQuery && (
            <>
              <span onClick={clearSearch} className="opp-link" style={{display: "inline-flex", alignItems: "center", gap: "7px", background: "#EAF1FB", border: "1px solid #C2D2E8", color: "#02095B", fontSize: "12.5px", fontWeight: "600", padding: "6px 10px 6px 12px", borderRadius: "18px", cursor: "pointer"}}>
                {`“${searchQuery}”`}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M6 6l12 12M18 6L6 18"></path>
                </svg>
              </span>
            </>
          )}
          {hasCatFilter && (
            <>
              <span onClick={clearCat} className="opp-link" style={{display: "inline-flex", alignItems: "center", gap: "7px", background: "#EAF1FB", border: "1px solid #C2D2E8", color: "#02095B", fontSize: "12.5px", fontWeight: "600", padding: "6px 10px 6px 12px", borderRadius: "18px", cursor: "pointer"}}>
                {activeCat}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M6 6l12 12M18 6L6 18"></path>
                </svg>
              </span>
            </>
          )}
          <span onClick={clearAll} className="opp-link" style={{fontSize: "12.5px", color: "#1A2CC3", fontWeight: "600", cursor: "pointer"}}>
            Clear all
          </span>
        </div>
      </>
    )}
    {noResults && (
      <>
        <div style={{textAlign: "center", padding: "64px 24px", background: "#fff", border: "1px solid #D7E3F4", borderRadius: "14px"}}>
          <div style={{width: "60px", height: "60px", margin: "0 auto", borderRadius: "14px", background: "#EAF1FB", display: "flex", alignItems: "center", justifyContent: "center", color: "#1A2CC3"}}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7"></circle>
              <path d="M21 21l-4-4"></path>
            </svg>
          </div>
          <h3 style={{margin: "18px 0 0", fontSize: "20px", fontWeight: "700", color: "#0B1030"}}>
            {`No experts match “${searchQuery}”`}
          </h3>
          <p style={{margin: "10px auto 0", fontSize: "14.5px", color: "#4B564F", lineHeight: "1.6", maxWidth: "380px"}}>
            Try a different term or category — or let us match you directly.
          </p>
          <div style={{display: "flex", gap: "12px", justifyContent: "center", marginTop: "22px", flexWrap: "wrap"}}>
            <button className="opp-btn" onClick={clearAll} style={{background: "#EAF1FB", color: "#02095B", padding: "12px 22px", borderRadius: "8px", fontSize: "14px", fontWeight: "600"}}>
              Clear filters
            </button>
            <button className="opp-btn" onClick={goRequest} style={{background: "#1A2CC3", color: "#fff", padding: "12px 22px", borderRadius: "8px", fontSize: "14px", fontWeight: "600"}}>
              Request an Expert
            </button>
          </div>
        </div>
      </>
    )}
    <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: "18px"}}>
      {visibleExperts.map((ex, __i) => (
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
                {`Oppenhaus ${ex.vetting}
              `}
              </span>
              <span style={{fontSize: "12px", color: "#5C665F"}}>
                {`· ${ex.years} yrs experience`}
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
            <div style={{marginTop: "13px", fontSize: "12.5px", color: "#5C665F"}}>
              <span style={{color: "#1A2CC3", fontWeight: "600"}}>
                Best for:
              </span>
               {ex.bestFor}
            </div>
            <div style={{marginTop: "9px", fontSize: "11.5px", color: "#5C665F", display: "flex", alignItems: "center", gap: "6px"}}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#02095B" strokeWidth="2.4">
                <path d="M20 6L9 17l-5-5"></path>
              </svg>
              Licence 
              &
               documents verified
            </div>
            <div style={{display: "flex", alignItems: "center", gap: "10px", marginTop: "17px", paddingTop: "16px", borderTop: "1px solid #E8EFF8"}}>
              <button className="opp-btn" onClick={goRequest} style={{flex: "1", background: "#1A2CC3", color: "#FFFFFF", padding: "11px", borderRadius: "5px", fontSize: "13px", fontWeight: "600", letterSpacing: ".4px"}}>
                Request introduction
              </button>
              <span className="opp-link" onClick={ex.onView} style={{fontSize: "13px", fontWeight: "600", color: "#02095B", whiteSpace: "nowrap"}}>
                Profile →
              </span>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
    {hasLocked && (
      <>
        <div style={{position: "relative", marginTop: "18px"}}>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: "18px", filter: "blur(5px)", opacity: ".55", pointerEvents: "none", maxHeight: "150px", overflow: "hidden"}}>
            <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "22px", height: "150px"}}></div>
            <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "22px", height: "150px"}}></div>
            <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "22px", height: "150px"}}></div>
          </div>
          <div style={{position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px"}}>
            <div style={{background: "#02095B", color: "#F4F8FE", borderRadius: "16px", boxShadow: "0 30px 70px rgba(2,9,91,.4)", padding: "34px 36px", maxWidth: "560px", width: "100%", textAlign: "center"}}>
              <div style={{width: "46px", height: "46px", borderRadius: "12px", background: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                  <rect x="5" y="11" width="14" height="9" rx="2"></rect>
                  <path d="M8 11V7a4 4 0 018 0v4"></path>
                </svg>
              </div>
              <h3 style={{margin: "0", fontSize: "23px", fontWeight: "600"}}>
                You&apos;ve viewed 5 experts free
              </h3>
              <p style={{margin: "10px auto 0", fontSize: "14.5px", color: "#CAD4F2", lineHeight: "1.55", maxWidth: "420px", fontWeight: "400"}}>
                Unlock all 
                <strong style={{color: "#A5D7FC"}}>
                  {`${resultCount}+`}
                </strong>
                 vetted experts in this category — full profiles, verification details and unlimited introductions.
              </p>
              <div style={{display: "flex", alignItems: "baseline", justifyContent: "center", gap: "6px", margin: "22px 0 4px"}}>
                <span style={{fontSize: "40px", fontWeight: "700", color: "#FFFFFF"}}>
                  $9.99
                </span>
                <span style={{fontSize: "15px", color: "#9FB0E0"}}>
                  / month
                </span>
              </div>
              <div style={{fontSize: "12.5px", color: "#8E9BD0", letterSpacing: ".4px"}}>
                Cancel anytime · Full access to the directory
              </div>
              <button className="opp-btn" onClick={goCheckoutSeeker} style={{marginTop: "20px", width: "100%", background: "#1A2CC3", color: "#FFFFFF", padding: "15px", borderRadius: "8px", fontSize: "15px", fontWeight: "600", letterSpacing: ".4px"}}>
                Subscribe to unlock
              </button>
              <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 18px", marginTop: "18px", fontSize: "12.5px", color: "#CAD4F2"}}>
                <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  Unlimited profiles
                </span>
                <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  Direct introductions
                </span>
                <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  Verification details
                </span>
              </div>
            </div>
          </div>
        </div>
      </>
    )}
    <div style={{marginTop: "34px", background: "#0A1450", borderRadius: "12px", padding: "32px 34px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "22px", flexWrap: "wrap"}}>
      <div>
        <h3 style={{margin: "0", color: "#F4F8FE", fontSize: "21px", fontWeight: "600"}}>
          Can&apos;t decide who&apos;s right for you?
        </h3>
        <p style={{margin: "8px 0 0", color: "#CAD4F2", fontSize: "14px", fontWeight: "400", maxWidth: "520px"}}>
          Describe your situation and Oppenhaus will introduce you to the best-matched vetted experts — at no cost.
        </p>
      </div>
      <button className="opp-btn" onClick={goRequest} style={{background: "#1A2CC3", color: "#FFFFFF", padding: "14px 26px", borderRadius: "5px", fontSize: "14px", fontWeight: "600", letterSpacing: ".5px", whiteSpace: "nowrap"}}>
        Request an Expert
      </button>
    </div>
  </div>
</section>
    </div>
  );
}
