import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ContactCTA() {
  return <section className="bg-[#eae5dc] py-20 sm:py-28"><div className="section-shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow">A new beginning</p><h2 className="display-title mt-5 max-w-3xl text-5xl sm:text-6xl lg:text-7xl">Let’s Create Something Extraordinary.</h2><p className="mt-6 max-w-lg text-sm leading-7 text-[#77746e]">Tell us what you are imagining. We would love to hear about the place you have in mind.</p></div><Link href="/contact" className="button-solid shrink-0">Start a Project <ArrowUpRight size={15} /></Link></div></section>;
}
