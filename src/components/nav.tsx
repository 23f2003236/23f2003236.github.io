"use client";

import { useState, useEffect } from "react";
import { Download, Menu, X } from "lucide-react";
import { site, nav } from "@/lib/data";
import { CommandPalette } from "./command-palette";

export function Nav() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const sections = nav.map(({id}) => document.getElementById(id)!);
    function update() {
      const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const visible = sections.filter(el => el.getBoundingClientRect().top <= innerHeight * .32);
      setActive(last ? "contact" : visible.at(-1)?.id || "home");
      setScrolled(window.scrollY > 32);
    }
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header className={`topbar ${scrolled ? "solid" : ""} ${menu ? "expanded" : ""}`}>
      <a className="brand" href="#home" onClick={() => setMenu(false)}>
        <img src="/logo.svg" alt="" width={42} height={30} />
        Rohan Kumar
      </a>
      <nav id="navigation" aria-label="Main navigation">
        {nav.map(({id, label}) => (
          <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
            onClick={() => setMenu(false)}>{label}</a>
        ))}
      </nav>
      <div className="actions">
        <a className="pill resume" href={site.resumePath} download>Résumé <Download /></a>
        <button className="toggle round" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}
          aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
      <CommandPalette open={open} setOpen={setOpen} />
    </header>
  );
}
