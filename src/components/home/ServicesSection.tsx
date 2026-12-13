import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesSection() {
  return (
    <section className="section-space bg-[#eae5dc]">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end"><SectionHeading eyebrow="What we do" title="Spaces shaped around the way we live." /><p className="max-w-lg pb-2 text-sm leading-7 text-[#77746e]">From a private residence to a considered place to gather, we bring a singular perspective to every scale of work.</p></div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">{services.slice(0, 4).map((service, i) => <Reveal key={service.title} delay={i * .06}>
          <Link href="/services" className="group block">
            <div className="image-frame aspect-[4/5]"><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw" className="object-cover" /></div>
            <div className="flex items-start justify-between gap-3 border-b border-black/15 py-5"><div><h3 className="font-editorial text-xl sm:text-2xl">{service.title}</h3><p className="mt-2 text-xs leading-5 text-[#77746e]">{service.short}</p></div><ArrowUpRight size={16} className="mt-1 shrink-0 text-[#a68a64] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
          </Link>
        </Reveal>)}</div>
      </div>
    </section>
  );
}
