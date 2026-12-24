"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";
import { contactHref, navLinks } from "@/data/site";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header
        className="sticky top-0 z-40 border-b border-paper/10 bg-ink/90 backdrop-blur"
        onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && close()}
      >
        <Container className="flex h-16 items-center justify-between gap-4">
          <a href="#main" onClick={close} className="inline-flex min-h-11 items-center font-display text-xl font-bold tracking-wide">AYSAPAT</a>

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            <nav aria-label="Main" className="flex gap-6 lg:gap-8">
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-paper">{l.label}</a>
              ))}
            </nav>
            <a href={contactHref} className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper">Start a project</a>
          </div>

          <button ref={toggle} type="button" className="-mr-2 grid size-11 shrink-0 place-items-center md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </Container>

        <AnimatePresence>
          {open && (
            <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-paper/10 bg-surface p-5 sm:px-8 md:hidden">
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={close} className="block py-3 text-lg">{l.label}</a>
              ))}
              <a href={contactHref} onClick={close} className="mt-3 block rounded-full bg-accent py-3.5 text-center font-semibold text-ink">Start a project</a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}