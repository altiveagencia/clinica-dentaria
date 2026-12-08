/** Rótulo editorial de secção: "01 — Sobre". */
export function SectionLabel({
  index,
  children,
  tone = "dark",
}: {
  index: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
}) {
  const color = tone === "dark" ? "text-taupe" : "text-porcelain/60";
  return (
    <p
      data-observe
      className={`flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.32em] ${color}`}
    >
      <span className="tabular-nums">{index}</span>
      <span aria-hidden="true" className="h-px w-10 bg-champagne" />
      {children}
    </p>
  );
}

/** Marca honesta para dados ainda por confirmar. */
export function Pending({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={`border-b border-dashed border-champagne ${tone === "dark" ? "text-taupe" : "text-porcelain/70"}`}
    >
      {children}
    </span>
  );
}
