"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative flex min-h-[740px] h-[100svh] max-h-[1120px] items-end overflow-hidden bg-[#262622] text-white" id="top">
      <motion.div className="absolute inset-0" initial={reduceMotion ? false : { scale: 1.07, opacity: .7 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 1.6, ease: [.2,.65,.25,1] }}>
        <Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90" alt="Modern stone villa surrounded by Mediterranean light" fill priority sizes="100vw" className="object-cover object-center" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-black/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
      <div className="section-shell relative z-10 pb-20 pt-36 sm:pb-28 lg:pb-32">
        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, duration: reduceMotion ? 0 : .7 }} className="eyebrow text-white/80">Independent architecture &amp; interiors</motion.p>
        <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .32, duration: reduceMotion ? 0 : .9 }} className="display-title mt-7 max-w-5xl text-[clamp(3.3rem,9.3vw,8.6rem)] text-balance">Designing Spaces<br className="hidden sm:block" /> Beyond Imagination.</motion.h1>
        <motion.div initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .75, duration: reduceMotion ? 0 : .8 }} className="mt-8 flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-12">
          <p className="max-w-md text-sm leading-7 text-white/75">We shape thoughtful architecture and interiors for people who see possibility in every space.</p>
          <div className="flex flex-wrap gap-3"><Link href="/projects" className="button-solid">Explore Our Work <ArrowRight size={15} /></Link><Link href="/studio" className="button-outline">Discover Our Studio</Link></div>
        </motion.div>
      </div>
      <a href="#intro" aria-label="Scroll to studio introduction" className="absolute bottom-8 right-8 z-10 flex items-center gap-3 text-[.57rem] uppercase tracking-[.22em] text-white/80 sm:right-12"><span className="hidden sm:block">Scroll to discover</span><ArrowDown size={15} className="animate-bounce" /></a>
      <div className="absolute bottom-9 left-8 z-10 hidden text-[.58rem] tracking-[.18em] text-white/70 md:block">LONDON · WORKING WORLDWIDE</div>
    </section>
  );
}
