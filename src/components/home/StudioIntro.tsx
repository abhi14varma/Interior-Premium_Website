import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function StudioIntro() {
  return (
    <section id="intro" className="section-space">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">
        <Reveal>
          <div className="image-frame aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]"><Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1700&q=88" alt="Sculptural contemporary villa framed by trees" fill sizes="(max-width: 1024px) 90vw, 45vw" className="object-cover" /></div>
          <p className="mt-4 text-[.58rem] uppercase tracking-[.16em] text-[#77746e]">The Stillwater House · Amalfi Coast</p>
        </Reveal>
        <Reveal delay={.12} className="lg:pl-4">
          <p className="eyebrow">The studio</p>
          <h2 className="display-title mt-6 text-5xl sm:text-6xl lg:text-[5.2rem]">Architecture Is More Than Structure.</h2>
          <p className="mt-7 max-w-lg text-sm leading-7 text-[#77746e] sm:text-base sm:leading-8">It is the quiet feeling of arriving somewhere that understands you. ATELIER NOIR is an independent architecture and interior design studio creating meaningful places for living, gathering and belonging.</p>
          <p className="mt-5 max-w-lg text-sm leading-7 text-[#77746e]">Our work is shaped by curiosity, collaboration and a deep respect for the character of every place.</p>
          <Link href="/studio" className="text-link mt-8">Meet the studio <ArrowRight size={14} /></Link>
        </Reveal>
      </div>
    </section>
  );
}
