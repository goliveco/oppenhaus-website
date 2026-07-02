"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// The prototype's single search box design, reused identically on Home, Directory
// and Knowledge Hub. Every one of them submits to the Directory search results,
// matching the source's `submitSearch` / `onSearchKey` handlers.
export default function SearchPill({ initialQuery = "", dark = false }: { initialQuery?: string; dark?: boolean }) {
  const [value, setValue] = useState(initialQuery);
  const router = useRouter();

  function submit() {
    const q = value.trim();
    router.push(q ? `/directory?q=${encodeURIComponent(q)}` : "/directory");
  }

  return (
    <div
      style={{
        margin: dark ? "34px auto 0" : "0",
        maxWidth: 720,
        background: "#FFFFFF",
        borderRadius: 18,
        boxShadow: dark ? "0 30px 70px rgba(2,9,91,.45)" : "0 18px 44px rgba(2,9,91,.35)",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 10px 10px 22px",
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A2CC3" strokeWidth="2.2" style={{ flex: "none" }}>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4-4" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
        placeholder="Ask Oppenhaus or search experts — “verify a title in Kiambu”…"
        style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontSize: 16, color: "#1D2522", padding: "14px 0" }}
      />
      <button
        className="opp-btn"
        onClick={submit}
        style={{ flex: "none", width: 52, height: 52, borderRadius: 13, background: "#1A2CC3", display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.3">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
