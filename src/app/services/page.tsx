import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Services", description: "Architecture, interiors, residential, commercial and hospitality design by ATELIER NOIR." };

export default function ServicesPage() {
  return <>
    <section className="section-shell pb-16 pt-36 sm:pb-24 sm:pt-48"><p className="eyebrow">How we can help</p><h1 className="display-title mt-6 max-w-5xl text-6xl sm:text-8xl">Thoughtful design,<br />at every scale.</h1><p className="mt-8 max-w-2xl text-sm leading-7 text-[#77746e] sm:text-base">A connected set of services for people, developers and businesses shaping meaningful places.</p></section>
    <div>{services.map((service, i) => <section key={service.title} className={`border-t border-black/10 py-16 sm:py-24 ${i % 2 ? "bg-[#eae5dc]" : ""}`}><div className={`section-shell grid items-center gap-9 lg:grid-cols-2 lg:gap-20 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}><Reveal><div className="image-frame aspect-[5/4]"><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 1024px) 90vw, 46vw" className="object-cover" /></div></Reveal><Reveal delay={.1}><p className="eyebrow">0{i + 1} / Our services</p><h2 className="display-title mt-5 text-4xl sm:text-6xl">{service.title}</h2><p className="mt-5 text-sm leading-7 text-[#77746e]">{service.description}</p><h3 className="mt-8 text-[.63rem] uppercase tracking-[.18em]">What we deliver</h3><ul className="mt-4 grid gap-x-6 gap-y-2 text-sm text-[#77746e] sm:grid-cols-2">{service.deliverables.map((item) => <li key={item} className="border-t border-black/10 py-2">{item}</li>)}</ul><p className="mt-7 max-w-xl text-sm leading-7"><span className="text-[.62rem] uppercase tracking-[.15em] text-[#a68a64]">Our approach&nbsp;&nbsp; </span>{service.approach}</p><Link href="/contact" className="text-link mt-7">Discuss your project <ArrowUpRight size={14} /></Link></Reveal></div></section>)}</div>
    <ContactCTA />
  </>;
}
