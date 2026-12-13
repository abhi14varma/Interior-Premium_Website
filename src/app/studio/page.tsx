import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsSection } from "@/components/home/StatsSection";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = { title: "The Studio", description: "Meet ATELIER NOIR, an independent architecture and interior design studio working across the world." };

const process = [
  { n: "01", title: "Discover", text: "We listen closely, ask better questions and learn what matters most. We explore the site, the context and the opportunity together." },
  { n: "02", title: "Concept", text: "We shape an original idea around your ambitions. A clear concept gives every decision a shared direction and meaning." },
  { n: "03", title: "Design", text: "We develop the architecture and interiors with care, bringing proportion, material, light and detail into a coherent whole." },
  { n: "04", title: "Deliver", text: "We work alongside trusted collaborators to carry the design through, staying present from the first drawing to the final reveal." },
];

export default function StudioPage() {
  return <>
    <section className="relative flex min-h-[76vh] items-end overflow-hidden bg-[#302f2b] text-white">
      <Image src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=88" alt="Sculptural architecture beside a Mediterranean landscape" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/20" />
      <div className="section-shell relative z-10 pb-20 pt-36 sm:pb-28"><p className="eyebrow text-white/75">A studio for meaningful places</p><h1 className="display-title mt-6 max-w-5xl text-6xl sm:text-8xl lg:text-[8rem]">Space to<br />become.</h1><p className="mt-7 max-w-lg text-sm leading-7 text-white/80">We are an independent team of architects and designers guided by curiosity, craft and a lasting respect for place.</p></div>
    </section>
    <section className="section-space"><div className="section-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-24"><Reveal><p className="eyebrow">Who we are</p></Reveal><Reveal delay={.1}><h2 className="display-title max-w-4xl text-4xl leading-tight sm:text-6xl">We make places feel like they could only ever be here.</h2><p className="mt-8 max-w-2xl text-sm leading-8 text-[#77746e]">Founded in London, ATELIER NOIR is a close-knit architecture and interior design practice working internationally. We bring together architecture, interiors and landscape to create a connected experience at every scale.</p><p className="mt-5 max-w-2xl text-sm leading-8 text-[#77746e]">Our studio is intentionally collaborative. We make room for generous ideas, thoughtful debate and the value of getting the small things right.</p></Reveal></div></section>
    <section className="bg-[#eae5dc] py-20 sm:py-28"><div className="section-shell grid gap-10 lg:grid-cols-2 lg:items-center"><Reveal><p className="eyebrow">Our philosophy</p><h2 className="display-title mt-5 max-w-2xl text-5xl sm:text-6xl">Quiet confidence. Lasting character.</h2></Reveal><Reveal delay={.1}><p className="max-w-xl text-sm leading-8 text-[#77746e]">We believe good design does not need to shout. It should feel inevitable, invite curiosity and reward a second look. We are drawn to honest materials, generous light and the moments of surprise that make a place memorable.</p><p className="mt-5 max-w-xl text-sm leading-8 text-[#77746e]">Above all, we believe thoughtful design begins with empathy: for the people who will inhabit a space, for the communities around it and for the landscapes it touches.</p></Reveal></div></section>
    <section className="section-space"><div className="section-shell"><SectionHeading eyebrow="Our approach" title="A clear idea, carried through with care." description="We bring architecture and interiors together from the beginning, making thoughtful decisions at every scale." /><div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{process.map((step, i) => <Reveal key={step.n} delay={i * .07} className="border-t border-black/15 pt-5"><p className="eyebrow">{step.n}</p><h3 className="font-editorial mt-5 text-3xl">{step.title}</h3><p className="mt-4 text-sm leading-7 text-[#77746e]">{step.text}</p></Reveal>)}</div></div></section>
    <section className="bg-[#171715] py-20 text-white"><div className="section-shell grid gap-10 lg:grid-cols-2"><Reveal><p className="eyebrow">The people behind the work</p><h2 className="display-title mt-5 max-w-2xl text-5xl sm:text-6xl">A studio built on shared curiosity.</h2><p className="mt-6 max-w-xl text-sm leading-7 text-white/60">Our core team brings together architectural thinking, interior craft and a deep understanding of how places are made. We assemble the right network of collaborators for each commission.</p></Reveal><div className="grid grid-cols-2 gap-x-8 gap-y-7 self-end">{[{ name: "Amara Laurent", role: "Founding Partner · Architecture" }, { name: "Theo Mercer", role: "Founding Partner · Interiors" }, { name: "Mina Sato", role: "Associate · Design" }, { name: "Rafael Costa", role: "Associate · Project Delivery" }].map((person, i) => <Reveal key={person.name} delay={i * .07} className="border-t border-white/20 pt-4"><p className="font-editorial text-2xl">{person.name}</p><p className="mt-2 text-[.6rem] uppercase leading-5 tracking-[.14em] text-white/50">{person.role}</p></Reveal>)}</div></div></section>
    <StatsSection />
    <section className="section-space"><div className="section-shell grid gap-10 md:grid-cols-[1fr_1fr] md:items-center"><Reveal><div className="image-frame aspect-[4/3]"><Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85" alt="Private home nestled into an olive grove" fill sizes="(max-width: 768px) 90vw, 45vw" className="object-cover" /></div></Reveal><Reveal><p className="eyebrow">Work with us</p><h2 className="display-title mt-5 text-5xl sm:text-6xl">Good work starts with a conversation.</h2><p className="mt-6 max-w-lg text-sm leading-7 text-[#77746e]">We take on a select number of projects each year, allowing us to give each one the attention it deserves.</p><Link href="/contact" className="text-link mt-8">Tell us about your project <ArrowRight size={14} /></Link></Reveal></div></section>
    <ContactCTA />
  </>;
}
