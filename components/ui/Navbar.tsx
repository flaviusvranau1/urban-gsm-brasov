"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { navLinks, site } from "@/content/site";
import { scrollToId, scrollToTop } from "@/lib/scroll";

/** Fixed navbar: transparent over the hero, glass blur once scrolled. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 32));

  // Scrollspy: highlight the nav link of the section currently in view.
  useEffect(() => {
    const targets = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (open) {
      document.documentElement.style.overflow = "hidden";
      window.__lenis?.stop();
    } else {
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    }
    return () => {
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    };
  }, [open]);

  function handleAnchor(e: MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setOpen(false);
    // Wait for the menu overlay to release the scroll lock before scrolling.
    requestAnimationFrame(() => scrollToId(href));
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-ink/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between md:h-20" aria-label="Navigație principală">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            scrollToTop();
          }}
          className="relative z-50 font-display text-lg font-bold tracking-tight text-paper"
          aria-label={`${site.name} — înapoi sus`}
        >
          URBAN<span className="text-volt">GSM</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleAnchor(e, link.href)}
                aria-current={active === link.href ? "true" : undefined}
                className={`group relative text-sm transition-colors hover:text-paper ${
                  active === link.href ? "text-paper" : "text-white/70"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-volt transition-transform duration-300 group-hover:scale-x-100 ${
                    active === link.href ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="#contact"
            onClick={(e) => handleAnchor(e, "#contact")}
            className="rounded-full bg-volt px-5 py-2.5 text-sm font-medium text-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_24px_rgba(204,255,0,0.35)]"
          >
            Cere ofertă
          </a>
        </div>

        {/* Mobile burger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="meniu-mobil"
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
          className="relative z-50 flex size-10 flex-col items-center justify-center gap-[5px] lg:hidden"
        >
          <span
            className={`h-px w-6 bg-paper transition-all duration-300 ${
              open ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-paper transition-all duration-300 ${
              open ? "scale-x-0 opacity-0" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-paper transition-all duration-300 ${
              open ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="meniu-mobil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex h-dvh flex-col justify-center bg-ink px-8 lg:hidden"
          >
            <ul className="space-y-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    className="block py-2 font-display text-4xl font-medium tracking-tight text-paper transition-colors hover:text-volt"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-10 border-t border-white/10 pt-6"
            >
              <a href={site.phone.href} className="text-lg text-white/70 hover:text-volt">
                {site.phone.display}
              </a>
              <p className="mt-1 text-sm text-white/40">{site.address.full}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
