import { CAT_ICON_PATHS } from "@/lib/data";

export default function CategoryIcon({ name, size }: { name: string; size: number }) {
  const inner = CAT_ICON_PATHS[name] || "";
  return (
    <span
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: size, height: size, color: "inherit" }}
      dangerouslySetInnerHTML={{
        __html: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`,
      }}
    />
  );
}
