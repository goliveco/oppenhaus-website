"use client";

export default function ScrollToTop() {
  return (
    <button
      className="scroll-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      style={{ position: "fixed", right: 22, bottom: 22, zIndex: 60, width: 48, height: 48, borderRadius: "50%", background: "#02095B", border: "1px solid #1E2A78", boxShadow: "0 10px 28px rgba(2,9,91,.35)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A5D7FC" strokeWidth="2.4"><path d="M12 19V6M6 12l6-6 6 6" /></svg>
    </button>
  );
}
