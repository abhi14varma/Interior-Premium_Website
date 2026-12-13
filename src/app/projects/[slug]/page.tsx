import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.intro, openGraph: { images: [project.image] } };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter((item) => item.slug !== project.slug && item.category === project.category).slice(0, 2);

  return <>
    <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-[#292925] text-white">
      <Image src={project.image} alt={project.imageAlt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/10" />
      <div className="section-shell relative z-10 pb-16 pt-40 sm:pb-24"><p className="eyebrow text-white/75">{project.category} · {project.year}</p><h1 className="display-title mt-5 text-6xl sm:text-8xl lg:text-[8rem]">{project.title}</h1><p className="mt-5 text-sm text-white/80">{project.location}</p></div>
    </section>
    <section className="section-space"><div className="section-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-24"><Reveal><p className="eyebrow">The project</p><dl className="mt-8 space-y-6 text-sm"><div><dt className="text-[.6rem] uppercase tracking-[.16em] text-[#77746e]">Location</dt><dd className="mt-2">{project.location}</dd></div><div><dt className="text-[.6rem] uppercase tracking-[.16em] text-[#77746e]">Year</dt><dd className="mt-2">{project.year}</dd></div><div><dt className="text-[.6rem] uppercase tracking-[.16em] text-[#77746e]">Area</dt><dd className="mt-2">{project.area}</dd></div><div><dt className="text-[.6rem] uppercase tracking-[.16em] text-[#77746e]">Scope</dt><dd className="mt-2">{project.scope}</dd></div></dl></Reveal><Reveal delay={.1}><p className="font-editorial text-3xl leading-snug sm:text-4xl">{project.intro}</p><h2 className="eyebrow mt-12">Design concept</h2><p className="mt-4 max-w-3xl text-sm leading-8 text-[#77746e]">{project.concept}</p></Reveal></div></section>
    <section className="section-shell pb-20"><div className="grid gap-5">{project.gallery.map((item, i) => <Reveal key={item.src} delay={i * .04}><div className={`image-frame relative ${item.aspect === "wide" ? "aspect-[16/9]" : "aspect-[4/5] lg:aspect-[16/9]"}`}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 1024px) 92vw, 85vw" className="object-cover" /></div></Reveal>)}</div></section>
    {related.length > 0 && <section className="section-space bg-[#eae5dc]"><div className="section-shell"><p className="eyebrow">Continue exploring</p><h2 className="display-title mt-5 text-4xl sm:text-6xl">Related work.</h2><div className="mt-10 grid gap-8 md:grid-cols-2">{related.map((item, i) => <ProjectCard key={item.slug} project={item} index={i} />)}</div></div></section>}
    <section className="section-shell flex flex-col justify-between gap-6 border-t border-black/10 py-10 sm:flex-row sm:items-center"><Link href={`/projects/${previous.slug}`} className="group flex items-center gap-4"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20 transition-colors group-hover:bg-[#20201e] group-hover:text-white"><ArrowLeft size={15} /></span><span><span className="eyebrow block">Previous</span><span className="mt-1 block font-editorial text-xl">{previous.title}</span></span></Link><Link href={`/projects/${next.slug}`} className="group flex items-center justify-end gap-4 text-right"><span><span className="eyebrow block">Next project</span><span className="mt-1 block font-editorial text-xl">{next.title}</span></span><span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20 transition-colors group-hover:bg-[#20201e] group-hover:text-white"><ArrowRight size={15} /></span></Link></section>
    <div className="section-shell pb-12 text-right"><Link href="/projects" className="text-link">All projects <ArrowUpRight size={14} /></Link></div>
    <ContactCTA />
  </>;
}
