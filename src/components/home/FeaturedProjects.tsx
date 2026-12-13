import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProjects() {
  return (
    <section className="section-space">
      <div className="section-shell">
        <div className="flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-end"><SectionHeading eyebrow="Selected work · 2023—2025" title="A collection of considered places." /><Link href="/projects" className="text-link mb-1 shrink-0">View all projects <ArrowRight size={14} /></Link></div>
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">{projects.filter((p) => p.featured).slice(0, 4).map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </div>
    </section>
  );
}
