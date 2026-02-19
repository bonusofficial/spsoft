export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <a href="#" className="font-[var(--font-heading)] text-lg font-bold tracking-tight text-foreground">
          SP<span className="text-primary">Soft</span>
        </a>

        <nav className="flex gap-8" aria-label="Footer navigation">
          {[
            { label: "บริการ", href: "#services" },
            { label: "ผลงาน", href: "#portfolio" },
            { label: "รีวิว", href: "#testimonials" }
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-sm text-muted-foreground">
          {`\u00A9 ${new Date().getFullYear()} SPSoft. All rights reserved.`}
        </p>
      </div>
    </footer>
  )
}
