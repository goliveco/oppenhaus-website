"use client";
import { useRouter } from "next/navigation";
import type { LegalSection } from "@/lib/data";

export default function LegalPage({
  kicker,
  title,
  updated,
  body,
}: {
  kicker: string;
  title: string;
  updated: string;
  body: LegalSection[];
}) {
  const router = useRouter();

  return (
    <div className="pg">
      <section className="pad-x" style={{ background: "#02095B", color: "#F4F8FE" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto", paddingTop: 40, paddingBottom: 40 }}>
          <div style={{ fontSize: 12, letterSpacing: ".6px", color: "#8E9BD0", marginBottom: 18 }}>
            <span className="opp-link" onClick={() => router.push("/")} style={{ color: "#8E9BD0" }}>Home</span>
            &nbsp;/&nbsp; <span style={{ color: "#CAD4F2" }}>{title}</span>
          </div>
          <div style={{ color: "#A5D7FC", fontSize: 12, letterSpacing: "3px", marginBottom: 14 }}>{kicker}</div>
          <h1 style={{ margin: 0, fontSize: "clamp(26px,3.4vw,38px)", fontWeight: 700, letterSpacing: "-.5px", color: "#FFFFFF" }}>{title}</h1>
          <div style={{ marginTop: 14, fontSize: 13, color: "#8E9BD0" }}>{updated}</div>
        </div>
      </section>
      <section className="sec-pad" style={{ maxWidth: "820px", margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
          {body.map((sec, i) => (
            <div key={i}>
              <h2 style={{ margin: "0 0 10px", fontSize: 19, fontWeight: 700, color: "#0B1030", letterSpacing: "-.2px" }}>{sec.heading}</h2>
              {sec.paras.map((p, j) => (
                <p key={j} style={{ margin: "0 0 12px", fontSize: 15, lineHeight: 1.7, color: "#4B564F" }}>
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, padding: "18px 22px", background: "#EAF1FB", border: "1px solid #D7E3F4", borderRadius: 12, fontSize: 13, color: "#5C665F", lineHeight: 1.6 }}>
          This is prototype content and has not been reviewed by qualified legal counsel. It must be reviewed and finalised by a lawyer before Oppenhaus relies on it in production.
        </div>
      </section>
    </div>
  );
}
