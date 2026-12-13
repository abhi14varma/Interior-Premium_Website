import type { Metadata } from "next";
import Image from "next/image";
import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = { title: "Selected Projects", description: "Explore residential, commercial, hospitality and interior projects by ATELIER NOIR." };

export default function ProjectsPage() {
  return <>
    <section className="relative flex min-h-[72vh] items-end overflow-hidden bg-[#302f2b] text-white"><Image src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=2400&q=88" alt="Sculptural modern architecture set among trees" fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" /><div className="section-shell relative z-10 pb-20 pt-40 sm:pb-28"><p className="eyebrow text-white/75">Selected work · 2023—2025</p><h1 className="display-title mt-6 max-w-5xl text-6xl sm:text-8xl">Places with<br />a point of view.</h1><p className="mt-7 max-w-xl text-sm leading-7 text-white/75">A growing body of work shaped by context, collaboration and the belief that good spaces stay with us.</p></div></section>
    <section className="section-space"><div className="section-shell"><ProjectGrid projects={projects} /><p className="mt-14 border-t border-black/10 pt-5 text-[.57rem] uppercase tracking-[.14em] text-[#77746e]">Fictional portfolio concept · Project narratives and figures are illustrative</p></div></section>
    <ContactCTA />
  </>;
}
