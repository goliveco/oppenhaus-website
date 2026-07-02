"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FEATURED_PROFILE_SLUG, FEATURED_ARTICLE_SLUG } from "@/lib/data";
import { supabaseBrowser, supabaseConfigured } from "@/lib/supabase/client";

interface IntroRequest { id: number; need: string; category: string | null; location: string | null; status: string; created_at: string; }

export default function ForYouPage() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);
  const [authMode, setAuthMode] = useState<"signup" | "signin">("signup");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [seekerActive, setSeekerActive] = useState(false);
  const [myRequests, setMyRequests] = useState<IntroRequest[]>([]);

  const isSignedOut = !loggedIn;
  const isSignup = authMode === "signup";
  const isSignin = authMode === "signin";

  async function refreshMe() {
    try {
      const res = await fetch("/api/me");
      const me = await res.json();
      setLoggedIn(me.signedIn);
      setSeekerActive(Boolean(me.seekerActive));
      setDisplayName(me.fullName || (me.email ? String(me.email).split("@")[0] : ""));
      if (me.signedIn) {
        const rq = await fetch("/api/requests").then((r) => r.json()).catch(() => ({ requests: [] }));
        setMyRequests(rq.requests ?? []);
      }
    } catch {
      setLoggedIn(false);
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => {
    refreshMe();
  }, []);

  async function doAuth() {
    setError(null);
    setMessage(null);
    if (!supabaseConfigured()) {
      setError("Accounts are not configured yet — Supabase environment variables are missing.");
      return;
    }
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    setBusy(true);
    const supabase = supabaseBrowser();
    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: fullName.trim() },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        if (data.session) {
          await refreshMe();
        } else {
          setMessage("Check your inbox — we've sent a confirmation link to finish creating your account.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        await refreshMe();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong — please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function doGoogle() {
    setError(null);
    if (!supabaseConfigured()) {
      setError("Accounts are not configured yet — Supabase environment variables are missing.");
      return;
    }
    const supabase = supabaseBrowser();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=/for-you` },
    });
    if (error) setError(error.message);
  }

  async function doLogout() {
    if (supabaseConfigured()) {
      await supabaseBrowser().auth.signOut();
    }
    setLoggedIn(false);
    setSeekerActive(false);
    setMyRequests([]);
  }

  const setSignup = () => { setAuthMode("signup"); setError(null); setMessage(null); };
  const setSignin = () => { setAuthMode("signin"); setError(null); setMessage(null); };
  const goDirectory = () => router.push("/directory");
  const goRequest = () => router.push("/request");
  const goHub = () => router.push("/knowledge-hub");
  const goArticle = () => router.push(`/knowledge-hub/${FEATURED_ARTICLE_SLUG}`);
  const goProfile = () => router.push(`/experts/${FEATURED_PROFILE_SLUG}`);
  const goCheckoutSeeker = () => router.push("/checkout?plan=seeker");

  if (checking) {
    return (
      <div className="pg" style={{ minHeight: "calc(100vh - 70px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#7484AE", fontSize: 14, letterSpacing: ".5px" }}>
        Loading your workspace…
      </div>
    );
  }

  return (
    <div className="pg">
{loggedIn && (
  <>
    <section style={{position: "relative", background: "#02095B", color: "#F4F8FE", minHeight: "calc(100vh - 70px)"}}>
      <div className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "14px"}}>
          <div>
            <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "2.6px", marginBottom: "10px"}}>
              FOR YOU
            </div>
            <h1 style={{margin: "0", fontSize: "clamp(26px,3.4vw,38px)", fontWeight: "800", lineHeight: "1.05", letterSpacing: "-.5px", color: "#fff"}}>
              {`Welcome back${displayName ? `, ${displayName}` : ""}`}
            </h1>
            <p style={{margin: "10px 0 0", color: "#CAD4F2", fontSize: "15.5px"}}>
              Your Oppenhaus workspace — resources, saved experts and your subscription.
            </p>
          </div>
          <button className="opp-btn opp-ghost" onClick={doLogout} style={{background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: "11px 20px", borderRadius: "8px", fontSize: "13.5px", fontWeight: "600", letterSpacing: ".4px"}}>
            Sign out
          </button>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "1.15fr .85fr", gap: "22px", marginTop: "34px", alignItems: "start"}} className="foryou-grid">
          <div style={{display: "flex", flexDirection: "column", gap: "18px"}}>
            <div style={{display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px"}} className="fy-actions">
              <div className="opp-card" onClick={goDirectory} style={{background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "12px", padding: "20px", cursor: "pointer"}}>
                <div style={{width: "40px", height: "40px", borderRadius: "10px", background: "rgba(165,215,252,.12)", display: "flex", alignItems: "center", justifyContent: "center", color: "#A5D7FC"}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <circle cx="11" cy="11" r="7"></circle>
                    <path d="M21 21l-4-4"></path>
                  </svg>
                </div>
                <div style={{marginTop: "14px", fontSize: "15px", fontWeight: "600", color: "#fff"}}>
                  Find an expert
                </div>
                <div style={{fontSize: "12.5px", color: "#8E9BD0", marginTop: "3px"}}>
                  Search the directory
                </div>
              </div>
              <div className="opp-card" onClick={goRequest} style={{background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "12px", padding: "20px", cursor: "pointer"}}>
                <div style={{width: "40px", height: "40px", borderRadius: "10px", background: "rgba(165,215,252,.12)", display: "flex", alignItems: "center", justifyContent: "center", color: "#A5D7FC"}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M4 4h16v12H5.2L4 17.5z"></path>
                    <path d="M8 9h8M8 12h5"></path>
                  </svg>
                </div>
                <div style={{marginTop: "14px", fontSize: "15px", fontWeight: "600", color: "#fff"}}>
                  Request an intro
                </div>
                <div style={{fontSize: "12.5px", color: "#8E9BD0", marginTop: "3px"}}>
                  Get matched free
                </div>
              </div>
              <div className="opp-card" onClick={goHub} style={{background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "12px", padding: "20px", cursor: "pointer"}}>
                <div style={{width: "40px", height: "40px", borderRadius: "10px", background: "rgba(165,215,252,.12)", display: "flex", alignItems: "center", justifyContent: "center", color: "#A5D7FC"}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M4 5a2 2 0 012-2h6v16H6a2 2 0 00-2 2zM20 5a2 2 0 00-2-2h-6v16h6a2 2 0 012 2z"></path>
                  </svg>
                </div>
                <div style={{marginTop: "14px", fontSize: "15px", fontWeight: "600", color: "#fff"}}>
                  Read guides
                </div>
                <div style={{fontSize: "12.5px", color: "#8E9BD0", marginTop: "3px"}}>
                  Knowledge Hub
                </div>
              </div>
            </div>
            <div style={{background: "#F4F8FE", borderRadius: "14px", padding: "24px 26px"}}>
              <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px"}}>
                <h2 style={{margin: "0", fontSize: "18px", fontWeight: "700", color: "#0B1030"}}>
                  Resources for you
                </h2>
                <span className="opp-link" onClick={goHub} style={{fontSize: "13px", color: "#1A2CC3", fontWeight: "600"}}>
                  View all →
                </span>
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                <div className="opp-link" onClick={goArticle} style={{display: "flex", gap: "14px", alignItems: "center", padding: "14px", border: "1px solid #D7E3F4", borderRadius: "10px", cursor: "pointer"}}>
                  <div style={{width: "44px", height: "44px", borderRadius: "9px", background: "#EAF1FB", color: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
                      <path d="M9 12l2 2 4-4"></path>
                    </svg>
                  </div>
                  <div style={{flex: "1"}}>
                    <div style={{fontSize: "14.5px", fontWeight: "600", color: "#0B1030"}}>
                      How to verify a title deed before you buy
                    </div>
                    <div style={{fontSize: "12.5px", color: "#7484AE", marginTop: "2px"}}>
                      Land Safety · 8 min read
                    </div>
                  </div>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9DB6DC" strokeWidth="2">
                    <path d="M9 6l6 6-6 6"></path>
                  </svg>
                </div>
                <div className="opp-link" onClick={goArticle} style={{display: "flex", gap: "14px", alignItems: "center", padding: "14px", border: "1px solid #D7E3F4", borderRadius: "10px", cursor: "pointer"}}>
                  <div style={{width: "44px", height: "44px", borderRadius: "9px", background: "#EAF1FB", color: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M3 21h18M5 21V8l7-5 7 5v13"></path>
                    </svg>
                  </div>
                  <div style={{flex: "1"}}>
                    <div style={{fontSize: "14.5px", fontWeight: "600", color: "#0B1030"}}>
                      Buying property from the diaspora safely
                    </div>
                    <div style={{fontSize: "12.5px", color: "#7484AE", marginTop: "2px"}}>
                      Diaspora · 10 min read
                    </div>
                  </div>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9DB6DC" strokeWidth="2">
                    <path d="M9 6l6 6-6 6"></path>
                  </svg>
                </div>
                <div className="opp-link" onClick={goArticle} style={{display: "flex", gap: "14px", alignItems: "center", padding: "14px", border: "1px solid #D7E3F4", borderRadius: "10px", cursor: "pointer"}}>
                  <div style={{width: "44px", height: "44px", borderRadius: "9px", background: "#EAF1FB", color: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M3 3v18h18"></path>
                      <path d="M7 14l4-4 3 3 5-6"></path>
                    </svg>
                  </div>
                  <div style={{flex: "1"}}>
                    <div style={{fontSize: "14.5px", fontWeight: "600", color: "#0B1030"}}>
                      Furnished apartments: calculating real yield
                    </div>
                    <div style={{fontSize: "12.5px", color: "#7484AE", marginTop: "2px"}}>
                      Investment · 9 min read
                    </div>
                  </div>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9DB6DC" strokeWidth="2">
                    <path d="M9 6l6 6-6 6"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div style={{background: "#F4F8FE", borderRadius: "14px", padding: "24px 26px"}}>
              <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px"}}>
                <h2 style={{margin: "0", fontSize: "18px", fontWeight: "700", color: "#0B1030"}}>
                  Saved experts
                </h2>
                <span className="opp-link" onClick={goDirectory} style={{fontSize: "13px", color: "#1A2CC3", fontWeight: "600"}}>
                  Browse more →
                </span>
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                <div style={{display: "flex", gap: "13px", alignItems: "center", padding: "14px", border: "1px solid #D7E3F4", borderRadius: "10px"}}>
                  <div style={{width: "44px", height: "44px", borderRadius: "50%", background: "#02095B", color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", flex: "none"}}>
                    AW
                  </div>
                  <div style={{flex: "1"}}>
                    <div style={{fontSize: "14.5px", fontWeight: "600", color: "#0B1030"}}>
                      Achieng 
                      &
                       Wachira Advocates
                    </div>
                    <div style={{fontSize: "12px", color: "#7484AE", marginTop: "2px"}}>
                      Real Estate Lawyers · Nairobi
                    </div>
                  </div>
                  <button className="opp-btn" onClick={goProfile} style={{background: "#EAF1FB", color: "#02095B", padding: "9px 15px", borderRadius: "7px", fontSize: "12.5px", fontWeight: "600"}}>
                    View
                  </button>
                </div>
                <div style={{display: "flex", gap: "13px", alignItems: "center", padding: "14px", border: "1px solid #D7E3F4", borderRadius: "10px"}}>
                  <div style={{width: "44px", height: "44px", borderRadius: "50%", background: "#0A1450", color: "#A5D7FC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", flex: "none"}}>
                    KV
                  </div>
                  <div style={{flex: "1"}}>
                    <div style={{fontSize: "14.5px", fontWeight: "600", color: "#0B1030"}}>
                      Kiprono Valuers Ltd
                    </div>
                    <div style={{fontSize: "12px", color: "#7484AE", marginTop: "2px"}}>
                      Valuers · Nairobi
                    </div>
                  </div>
                  <button className="opp-btn" onClick={goProfile} style={{background: "#EAF1FB", color: "#02095B", padding: "9px 15px", borderRadius: "7px", fontSize: "12.5px", fontWeight: "600"}}>
                    View
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "18px"}}>
            <div style={{background: "#F4F8FE", borderRadius: "14px", padding: "26px", border: "2px solid #A5D7FC"}}>
              <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
                <span style={{fontSize: "11px", letterSpacing: "1.4px", color: "#1A2CC3", fontWeight: "700"}}>
                  YOUR PLAN
                </span>
                <span style={{fontSize: "11px", fontWeight: "700", color: seekerActive ? "#fff" : "#0B1030", background: seekerActive ? "#1A2CC3" : "#EAF1FB", padding: "4px 10px", borderRadius: "14px"}}>
                  {seekerActive ? "PREMIUM" : "FREE"}
                </span>
              </div>
              <div style={{marginTop: "14px", fontSize: "15px", color: "#4B564F", lineHeight: "1.5"}}>
                {seekerActive ? (
                  <>You have <strong style={{color: "#0B1030"}}>unlimited</strong> access to the full directory. Thank you for subscribing.</>
                ) : (
                  <>The directory shows <strong style={{color: "#0B1030"}}>5 experts free</strong> — upgrade for unlimited access.</>
                )}
              </div>
              <div style={{height: "8px", background: "#D7E3F4", borderRadius: "6px", marginTop: "12px", overflow: "hidden"}}>
                <div style={{width: "100%", height: "100%", background: "#1A2CC3"}}></div>
              </div>
              {!seekerActive && (
              <div style={{marginTop: "22px", paddingTop: "20px", borderTop: "1px solid #D7E3F4"}}>
                <div style={{display: "flex", alignItems: "baseline", gap: "6px"}}>
                  <span style={{fontSize: "32px", fontWeight: "800", color: "#0B1030"}}>
                    $9.99
                  </span>
                  <span style={{fontSize: "14px", color: "#7484AE"}}>
                    / month
                  </span>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "9px", margin: "16px 0 20px"}}>
                  <div style={{display: "flex", gap: "9px", alignItems: "center", fontSize: "13.5px", color: "#1D2522"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.4">
                      <path d="M20 6L9 17l-5-5"></path>
                    </svg>
                    Unlimited expert profiles
                  </div>
                  <div style={{display: "flex", gap: "9px", alignItems: "center", fontSize: "13.5px", color: "#1D2522"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.4">
                      <path d="M20 6L9 17l-5-5"></path>
                    </svg>
                    Unlimited introductions
                  </div>
                  <div style={{display: "flex", gap: "9px", alignItems: "center", fontSize: "13.5px", color: "#1D2522"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.4">
                      <path d="M20 6L9 17l-5-5"></path>
                    </svg>
                    Full verification details
                  </div>
                </div>
                <button className="opp-btn" onClick={goCheckoutSeeker} style={{width: "100%", background: "#1A2CC3", color: "#fff", padding: "14px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "700", letterSpacing: ".3px"}}>
                  Upgrade to Premium
                </button>
                <div style={{textAlign: "center", marginTop: "10px", fontSize: "12px", color: "#7484AE"}}>
                  Cancel anytime
                </div>
              </div>
              )}
            </div>
            <div style={{background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "14px", padding: "24px 26px"}}>
              <h3 style={{margin: "0 0 14px", fontSize: "16px", fontWeight: "700", color: "#fff"}}>
                Your requests
              </h3>
              <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                {myRequests.length === 0 && (
                  <div style={{fontSize: "13.5px", color: "#8E9BD0", lineHeight: 1.55}}>
                    No requests yet — tell us what you need and we&apos;ll match you with vetted experts, free.
                  </div>
                )}
                {myRequests.map((r, i) => (
                  <React.Fragment key={r.id}>
                    {i > 0 && <div style={{height: "1px", background: "#1E2A78"}}></div>}
                    <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px"}}>
                      <div>
                        <div style={{fontSize: "14px", color: "#F4F8FE"}}>
                          {[r.category, r.location].filter(Boolean).join(" · ") || r.need.slice(0, 48)}
                        </div>
                        <div style={{fontSize: "12px", color: "#8E9BD0", marginTop: "2px"}}>
                          {`Submitted ${new Date(r.created_at).toLocaleDateString()}`}
                        </div>
                      </div>
                      <span style={{fontSize: "11px", fontWeight: "600", color: r.status === "matched" ? "#A5D7FC" : "#8E9BD0", background: r.status === "matched" ? "rgba(165,215,252,.12)" : "rgba(255,255,255,.06)", padding: "5px 10px", borderRadius: "14px"}}>
                        {r.status.toUpperCase()}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <button className="opp-btn opp-ghost" onClick={goRequest} style={{width: "100%", marginTop: "18px", background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: "11px", borderRadius: "8px", fontSize: "13.5px", fontWeight: "600"}}>
                New request
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
)}
{isSignedOut && (
  <>
    <section className="req-layout" style={{minHeight: "calc(100vh - 70px)"}}>
      <div className="pad-x" style={{paddingTop: "56px", paddingBottom: "60px", background: "#F4F8FE", display: "flex", alignItems: "center", justifyContent: "center"}}>
        <div style={{maxWidth: "420px", width: "100%"}}>
          <div style={{color: "#1A2CC3", fontSize: "12px", letterSpacing: "2.6px", marginBottom: "14px"}}>
            FOR YOU
          </div>
          {isSignup && (
            <>
              <h1 style={{margin: "0", fontSize: "clamp(26px,3.4vw,36px)", fontWeight: "800", color: "#0B1030", lineHeight: "1.05", letterSpacing: "-.5px"}}>
                Create your free account
              </h1>
              <p style={{margin: "12px 0 0", fontSize: "15px", color: "#4B564F", lineHeight: "1.6"}}>
                Save experts, track your introductions and unlock the full directory whenever you&apos;re ready.
              </p>
            </>
          )}
          {isSignin && (
            <>
              <h1 style={{margin: "0", fontSize: "clamp(26px,3.4vw,36px)", fontWeight: "800", color: "#0B1030", lineHeight: "1.05", letterSpacing: "-.5px"}}>
                Welcome back
              </h1>
              <p style={{margin: "12px 0 0", fontSize: "15px", color: "#4B564F", lineHeight: "1.6"}}>
                Sign in to your Oppenhaus workspace.
              </p>
            </>
          )}
          <div style={{marginTop: "26px", display: "flex", flexDirection: "column", gap: "15px"}}>
            {isSignup && (
              <>
                <div>
                  <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
                    FULL NAME
                  </label>
                  <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Jane Mwende" style={{width: "100%", marginTop: "7px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "14.5px", background: "#fff", outline: "none"}} />
                </div>
              </>
            )}
            <div>
              <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
                EMAIL
              </label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@email.com" style={{width: "100%", marginTop: "7px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "14.5px", background: "#fff", outline: "none"}} />
            </div>
            <div>
              <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
                PASSWORD
              </label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") doAuth(); }} placeholder="••••••••" style={{width: "100%", marginTop: "7px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "14.5px", background: "#fff", outline: "none"}} />
            </div>
            {error && (
              <div style={{background: "#FEF2F2", border: "1px solid #FECACA", color: "#B91C1C", borderRadius: 8, padding: "11px 14px", fontSize: "13.5px", lineHeight: 1.5}}>
                {error}
              </div>
            )}
            {message && (
              <div style={{background: "#F0FDF4", border: "1px solid #BBF7D0", color: "#166534", borderRadius: 8, padding: "11px 14px", fontSize: "13.5px", lineHeight: 1.5}}>
                {message}
              </div>
            )}
            <button className="opp-btn" onClick={doAuth} disabled={busy} style={{background: "#1A2CC3", color: "#fff", padding: "15px", borderRadius: "8px", fontSize: "15px", fontWeight: "700", letterSpacing: ".3px", marginTop: "4px", opacity: busy ? 0.6 : 1}}>
              {busy ? "Please wait…" : isSignup ? "Create account" : "Sign in"}
            </button>
            <div style={{display: "flex", alignItems: "center", gap: "12px", margin: "2px 0"}}>
              <div style={{flex: "1", height: "1px", background: "#D7E3F4"}}></div>
              <span style={{fontSize: "12px", color: "#9DB6DC"}}>
                or
              </span>
              <div style={{flex: "1", height: "1px", background: "#D7E3F4"}}></div>
            </div>
            <button className="opp-btn" onClick={doGoogle} style={{background: "#fff", color: "#0B1030", border: "1px solid #C2D2E8", padding: "13px", borderRadius: "8px", fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px"}}>
              <span style={{fontWeight: "800", color: "#1A2CC3"}}>
                G
              </span>
              Continue with Google
            </button>
          </div>
          {isSignup && (
            <>
              <div style={{marginTop: "22px", fontSize: "13.5px", color: "#4B564F", textAlign: "center"}}>
                Already have an account? 
                <span className="opp-link" onClick={setSignin} style={{color: "#1A2CC3", fontWeight: "600", cursor: "pointer"}}>
                  Sign in
                </span>
              </div>
            </>
          )}
          {isSignin && (
            <>
              <div style={{marginTop: "22px", fontSize: "13.5px", color: "#4B564F", textAlign: "center"}}>
                New to Oppenhaus? 
                <span className="opp-link" onClick={setSignup} style={{color: "#1A2CC3", fontWeight: "600", cursor: "pointer"}}>
                  Create an account
                </span>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="pad-x" style={{background: "#02095B", color: "#F4F8FE", paddingTop: "56px", paddingBottom: "60px", position: "relative", overflow: "hidden", display: "flex", alignItems: "center"}}>
        <div style={{position: "absolute", inset: "0", opacity: ".06", backgroundImage: "repeating-linear-gradient(135deg,#A5D7FC 0 1px,transparent 1px 28px)"}}></div>
        <div style={{position: "relative", maxWidth: "440px"}}>
          <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "2.6px", marginBottom: "18px"}}>
            WHAT YOU GET
          </div>
          <h2 style={{margin: "0", fontSize: "28px", fontWeight: "800", lineHeight: "1.15", letterSpacing: "-.4px"}}>
            Your workspace for every property decision
          </h2>
          <div style={{marginTop: "28px", display: "flex", flexDirection: "column", gap: "22px"}}>
            <div style={{display: "flex", gap: "15px"}}>
              <div style={{width: "42px", height: "42px", border: "1.4px solid #1A2CC3", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#A5D7FC"}}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path d="M5 4h14v16l-7-3-7 3z"></path>
                </svg>
              </div>
              <div>
                <div style={{fontWeight: "700", fontSize: "16px"}}>
                  Save 
                  &
                   compare experts
                </div>
                <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.55", marginTop: "4px"}}>
                  Keep a shortlist of vetted professionals across every category.
                </div>
              </div>
            </div>
            <div style={{display: "flex", gap: "15px"}}>
              <div style={{width: "42px", height: "42px", border: "1.4px solid #1A2CC3", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#A5D7FC"}}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path d="M4 5a2 2 0 012-2h6v16H6a2 2 0 00-2 2zM20 5a2 2 0 00-2-2h-6v16h6a2 2 0 012 2z"></path>
                </svg>
              </div>
              <div>
                <div style={{fontWeight: "700", fontSize: "16px"}}>
                  Curated resources
                </div>
                <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.55", marginTop: "4px"}}>
                  Guides matched to where you are in your journey.
                </div>
              </div>
            </div>
            <div style={{display: "flex", gap: "15px"}}>
              <div style={{width: "42px", height: "42px", border: "1.4px solid #1A2CC3", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#A5D7FC"}}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"></path>
                  <path d="M9 12l2 2 4-4"></path>
                </svg>
              </div>
              <div>
                <div style={{fontWeight: "700", fontSize: "16px"}}>
                  Manage your subscription
                </div>
                <div style={{fontSize: "13.5px", color: "#CAD4F2", lineHeight: "1.55", marginTop: "4px"}}>
                  Unlock unlimited access for $9.99/month, cancel anytime.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
)}
    </div>
  );
}
