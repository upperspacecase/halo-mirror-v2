const READS = [
  { name: "Vogue", className: "font-serif text-[28px] tracking-tight" },
  { name: "Harper's Bazaar", className: "font-serif italic text-[22px] tracking-tight" },
  { name: "The Cut", className: "font-display text-[22px] font-medium tracking-tight" },
  { name: "goop", className: "font-display text-[28px] lowercase tracking-[-0.04em]" },
  { name: "Into The Gloss", className: "font-serif italic text-[20px] tracking-tight" },
  { name: "Allure", className: "font-display text-[24px] font-medium uppercase tracking-[0.18em]" },
];

export function LogoStrip() {
  return (
    <section className="border-t border-rule/70">
      <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-10 md:py-20">
        <div className="mb-8 text-center text-[11px] uppercase tracking-[0.28em] text-muted">
          For readers of
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 text-ink/85 sm:gap-x-14">
          {READS.map((r) => (
            <span key={r.name} className={r.className}>
              {r.name}
            </span>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-[560px] text-center text-[12px] text-muted">
          Built for the 32–48 reader who owns the mask, knows the science, and
          can't get to the chair.
        </p>
      </div>
    </section>
  );
}
