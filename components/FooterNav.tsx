const LINKS = ["Technology", "The Science", "Press", "Contact"];

export function FooterNav() {
  return (
    <footer className="border-t border-rule/70">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 px-6 py-8 text-[13px] text-muted sm:flex-row sm:justify-between sm:px-10">
        <nav className="flex items-center gap-7">
          {LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="cursor-pointer tracking-tight text-ink/75 transition-colors duration-150 hover:text-ink"
            >
              {link}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-[12px] text-muted">
          <span className="inline-block h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
          <span>© Halo Mirror. First batch — Q3 2026.</span>
        </div>
      </div>
    </footer>
  );
}
