"use client";
import { useEffect, useRef, useState } from "react";

// Ported from the prototype's scroll-reveal: sections below the fold fade/slide in.
// Uses a real IntersectionObserver since this runs in a normal browser (the design
// tool's own preview iframe needed a polling fallback; we don't).
export default function Reveal({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < (window.innerHeight || 800) * 0.82) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className={`reveal${visible ? " in" : ""}`} style={style}>
      {children}
    </section>
  );
}
