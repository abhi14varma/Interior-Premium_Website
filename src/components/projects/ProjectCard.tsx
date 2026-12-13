import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const portrait = index % 3 === 1;
  return (
    <article className={index % 2 ? "lg:mt-24" : ""}>
      <Link href={`/projects/${project.slug}`} className="group block">
        <div className={`image-frame ${portrait ? "aspect-[4/5]" : "aspect-[5/4]"}`}>
          <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 42vw" className="object-cover" />
          <div className="image-shade" />
          <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white opacity-0 transition-all duration-300 group-hover:opacity-100"><ArrowUpRight size={17} /></span>
        </div>
        <div className="flex items-start justify-between gap-4 pt-5">
          <div><h3 className="font-editorial text-2xl sm:text-3xl">{project.title}</h3><p className="mt-2 text-xs text-[#77746e]">{project.location}</p></div>
          <div className="pt-1 text-right text-[.58rem] uppercase tracking-[.14em] text-[#77746e]"><span className="block">{project.category}</span><span className="mt-2 block">{project.year}</span></div>
        </div>
      </Link>
    </article>
  );
}
