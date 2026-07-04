import { navLinks, site } from "@/content/site";

/** Minimal dark footer. Extra bottom padding on mobile for the floating call bar. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink pb-32 pt-16 text-paper md:pb-10">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold tracking-tight">
              URBAN<span className="text-volt">GSM</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Service GSM în Brașov. Diagnostic gratuit, reparații în aceeași zi și 12 luni
              garanție scrisă.
            </p>
          </div>

          <nav aria-label="Linkuri utile">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Navigare</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-volt"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li>{site.address.full}</li>
              <li>
                <a href={site.phone.href} className="transition-colors hover:text-volt">
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-volt"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>© {year} {site.name}. Toate drepturile rezervate.</p>
        </div>
      </div>
    </footer>
  );
}
