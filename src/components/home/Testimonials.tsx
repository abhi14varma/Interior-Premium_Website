import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return <section className="section-space"><div className="section-shell"><SectionHeading eyebrow="In their words" title="A lasting feeling is the best measure." /><div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">{testimonials.map((item, i) => <Reveal key={item.name} delay={i * .08} className="border-t border-black/15 pt-6"><Quote size={20} strokeWidth={1} className="text-[#a68a64]" /><blockquote className="mt-5 font-editorial text-2xl leading-snug">“{item.quote}”</blockquote><div className="mt-8"><p className="text-xs font-medium">{item.name}</p><p className="mt-1 text-[.62rem] text-[#77746e]">{item.project} · {item.location}</p></div></Reveal>)}</div></div></section>;
}
