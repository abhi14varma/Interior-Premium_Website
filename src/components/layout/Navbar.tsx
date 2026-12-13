"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "/" }, { label: "Studio", href: "/studio" },
  { label: "Services", href: "/services" }, { label: "Projects", href: "/projects" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (value) => setScrolled(value > 30));
  }, [scrollY]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const heroPage = pathname === "/";
  const compact = scrolled || !heroPage;
  const navText = compact ? "text-[#20201e]" : "text-white";

  return (
    <>
      <motion.header
        animate={{ backgroundColor: compact ? "rgba(246,244,239,0.96)" : "rgba(246,244,239,0)", color: compact ? "#20201e" : "#ffffff", borderColor: compact ? "rgba(32,32,30,0.12)" : "rgba(255,255,255,0)" }}
        transition={{ duration: reduceMotion ? 0 : 0.35 }}
        className={`fixed inset-x-0 top-0 z-50 border-b ${navText}`}
      >
        <div className="section-shell flex h-[76px] items-center justify-between">
          <Link href="/" className="relative z-50 flex flex-col leading-none" aria-label="ATELIER NOIR home">
            <span className="font-editorial text-[1.25rem] tracking-[.14em]">ATELIER NOIR</span>
            <span className="mt-1 text-[.48rem] tracking-[.27em] opacity-75">ARCHITECTURE · INTERIORS</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-9 lg:flex">
            {links.map((link) => { const active = pathname === link.href || (link.href === "/projects" && pathname.startsWith("/projects/")); return <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={`text-[.66rem] tracking-[.14em] transition-opacity hover:opacity-60 ${active ? "opacity-100" : "opacity-75"}`}>{link.label}</Link>; })}
          </nav>
          <div className="hidden lg:block">
            <Link href="/contact" className={`inline-flex items-center gap-2 border-b pb-2 text-[.66rem] tracking-[.14em] ${compact ? "border-[#a68a64]" : "border-white/60"}`}>Start a Project <ArrowUpRight size={14} strokeWidth={1.4} /></Link>
          </div>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} className="relative z-50 p-2 lg:hidden">
            {menuOpen ? <X size={22} strokeWidth={1.4} /> : <Menu size={22} strokeWidth={1.4} />}
          </button>
        </div>
      </motion.header>
      <AnimatePresence>
        {menuOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .3 }} className="fixed inset-0 z-40 flex flex-col justify-center bg-[#f6f4ef] px-8 pt-20 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {links.map((link, index) => <motion.div key={link.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : index * .07 }}><Link href={link.href} onClick={() => setMenuOpen(false)} className="font-editorial border-b border-black/10 py-4 text-4xl">{link.label}</Link></motion.div>)}
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="button-solid mt-8 w-fit">Start a Project <ArrowUpRight size={15} /></Link>
          </nav>
          <p className="absolute bottom-8 left-8 eyebrow">Spaces That Tell Stories.</p>
        </motion.div>}
      </AnimatePresence>
    </>
  );
}
