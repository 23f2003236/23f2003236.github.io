"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Download, Menu, Search, X } from "lucide-react";
import { CommandPalette, scrollToSection } from "@/components/command-palette";
import { nav, site } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...nav.map((n) => n.id)];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const goTo = useCallback((id: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollToSection(id), 80);
  }, []);

  return (
    <>
      {/* scroll progress */}
      <div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-px bg-transparent"
      >
        <div
          className="h-px origin-left bg-brand-strong transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-border bg-background/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10"
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2.5 whitespace-nowrap"
            aria-label="Rohan Kumar — back to top"
          >
            <Image
              src={site.avatar}
              alt=""
              width={64}
              height={64}
              priority
              className="h-8 w-8 rounded-full border border-line-strong object-cover transition-opacity group-hover:opacity-85"
            />
            <span className="flex items-baseline gap-2 font-display text-sm font-semibold tracking-tight">
              <span className="text-foreground">rohan kumar</span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors group-hover:text-brand lg:inline">
                / iit madras
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 rounded-xl border border-line-strong bg-card/80 p-1.5 backdrop-blur lg:flex">
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                data-active={active === item.id}
                className="rounded-lg px-4 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground data-[active=true]:bg-brand data-[active=true]:text-background"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-2 whitespace-nowrap rounded-md border border-border px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-line-strong hover:text-foreground lg:flex"
              aria-label="Open command palette (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5" aria-hidden />
              <span>Ctrl K</span>
            </button>
            <a
              href={site.resumePath}
              download="Rohan-Kumar-Resume.pdf"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-md border border-line-strong bg-secondary px-3 py-1.5 text-[13px] font-medium text-foreground transition-colors hover:bg-accent lg:flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden />
              Résumé
            </a>
            <button
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col bg-background/98 px-6 pt-24 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="flex flex-col divide-y divide-border">
            {nav.map((item, i) => (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                className="flex items-baseline gap-4 py-4 text-left"
              >
                <span className="font-mono text-[10px] text-muted-foreground">
                  0{i + 1}
                </span>
                <span className="display text-2xl font-medium text-foreground">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-auto space-y-4 pb-10">
            <a
              href={site.resumePath}
              download="Rohan-Kumar-Resume.pdf"
              className="flex items-center justify-center gap-2 rounded-md border border-line-strong bg-secondary py-3 text-sm font-medium"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download résumé
            </a>
            <button
              onClick={() => {
                setMenuOpen(false);
                setPaletteOpen(true);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-md border border-border py-3 font-mono text-xs text-muted-foreground"
            >
              <Search className="h-3.5 w-3.5" aria-hidden />
              Command palette · Ctrl K
            </button>
          </div>
        </div>
      )}

      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
    </>
  );
}
