import type { CSSProperties } from "react";

// The prototype's <image-slot> was a drag-and-drop placeholder editor. Six slots had
// real photography dropped into them before export (the vetting mosaic, the article
// hero and the contact map) — those are served from /public/images. Every other slot
// renders a soft placeholder panel awaiting real photography.
const REAL_IMAGES: Record<string, string> = {
  "vet-m1": "/images/vet-m1.webp",
  "vet-m2": "/images/vet-m2.webp",
  "vet-m3": "/images/vet-m3.webp",
  "vet-m4": "/images/vet-m4.webp",
  "article-hero": "/images/article-hero.webp",
  "contact-map": "/images/contact-map.webp",
};

export interface ImageSlotProps {
  id: string;
  shape?: "rect" | "rounded" | "circle" | "pill";
  fit?: "cover" | "contain" | "fill";
  radius?: number;
  placeholder?: string;
  style?: CSSProperties;
  className?: string;
}

export default function ImageSlot({ id, shape = "rounded", fit = "cover", radius = 12, placeholder = "", style, className }: ImageSlotProps) {
  const src = REAL_IMAGES[id];
  const borderRadius = shape === "circle" ? "50%" : shape === "pill" ? "999px" : shape === "rect" ? 0 : radius;

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- real photos are static local assets, next/image's remote optimization pipeline isn't needed here
      <img
        src={src}
        alt=""
        className={className}
        style={{ ...style, objectFit: fit, borderRadius }}
      />
    );
  }

  return (
    <div
      className={className}
      style={{
        ...style,
        borderRadius,
        background: "linear-gradient(135deg,rgba(165,215,252,.14),rgba(2,9,91,.05))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "rgba(2,9,91,.32)",
        fontSize: 11,
        letterSpacing: ".6px",
        textAlign: "center",
        padding: 8,
      }}
    >
      {placeholder}
    </div>
  );
}
