"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/types";
import { projectCategories } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string>("All Projects");
  const filtered = useMemo(() => active === "All Projects" ? projects : projects.filter((project) => project.category === active), [active, projects]);
  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-black/10 pb-5" aria-label="Filter projects by category">
        {projectCategories.map((category) => <button type="button" key={category} onClick={() => setActive(category)} aria-pressed={active === category} className={`text-[.65rem] uppercase tracking-[.14em] transition-colors ${active === category ? "text-[#a68a64]" : "text-[#77746e] hover:text-[#20201e]"}`}>{category}</button>)}
      </div>
      <div className="grid gap-x-7 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => <motion.div key={project.slug} layout initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: .35 }}><ProjectCard project={project} index={index} /></motion.div>)}
        </AnimatePresence>
      </div>
      {!filtered.length && <p className="py-20 text-center text-[#77746e]">There are no projects in this category yet.</p>}
    </div>
  );
}
