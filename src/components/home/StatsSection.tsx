import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

const stats = [{ value: "14", label: "Years of practice" }, { value: "62", label: "Projects completed" }, { value: "18", label: "Countries reached" }, { value: "09", label: "Design awards" }];

export function StatsSection() {
  return <section className="bg-[#171715] py-16 text-white sm:py-20"><div className="section-shell grid grid-cols-2 gap-y-10 md:grid-cols-4">{stats.map((stat, i) => <Reveal key={stat.label} delay={i * .08} className="border-l border-white/20 pl-5 sm:pl-8"><p className="font-editorial text-5xl sm:text-6xl"><CountUp value={Number(stat.value)} delay={i * .08} /><span className="text-[#a68a64]">+</span></p><p className="mt-3 text-[.62rem] uppercase tracking-[.16em] text-white/60">{stat.label}</p></Reveal>)}</div><p className="section-shell mt-12 text-[.55rem] uppercase tracking-[.14em] text-white/40">Fictional figures for this portfolio concept</p></section>;
}
