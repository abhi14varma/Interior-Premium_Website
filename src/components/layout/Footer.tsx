import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#171715] text-[#f6f4ef]">
      <div className="section-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10 lg:py-20">
        <div>
          <Link href="/" className="font-editorial text-2xl tracking-[.13em]">ATELIER NOIR</Link>
          <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">An independent architecture and design studio creating thoughtful spaces for living, gathering and belonging.</p>
          <p className="mt-5 eyebrow">Spaces That Tell Stories.</p>
        </div>
        <div><p className="eyebrow">Explore</p><ul className="mt-5 space-y-3 text-sm text-white/70">{[["Studio", "/studio"], ["Services", "/services"], ["Projects", "/projects"], ["Contact", "/contact"]].map(([label, href]) => <li key={href}><Link className="transition-colors hover:text-white" href={href}>{label}</Link></li>)}</ul></div>
        <div><p className="eyebrow">Services</p><ul className="mt-5 space-y-3 text-sm text-white/70"><li>Architecture</li><li>Interiors</li><li>Residential</li><li>Hospitality</li></ul></div>
        <div><p className="eyebrow">Get in touch</p><div className="mt-5 space-y-3 text-sm text-white/70"><a className="block hover:text-white" href="mailto:studio@ateliernoir.example">studio@ateliernoir.example</a><a className="block hover:text-white" href="tel:+442079460218">+44 (0)20 7946 0218</a><p>18 Clerkenwell Road<br />London EC1M 5PQ</p><a className="inline-flex items-center gap-2 pt-2 hover:text-white" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a></div></div>
      </div>
      <div className="section-shell flex flex-col gap-4 border-t border-white/15 py-6 text-[.62rem] tracking-[.12em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} ATELIER NOIR · FICTIONAL PORTFOLIO CONCEPT</span>
        <Link href="#main-content" className="inline-flex items-center gap-2 uppercase transition-colors hover:text-white">Back to top <ArrowUp size={13} /></Link>
      </div>
    </footer>
  );
}
