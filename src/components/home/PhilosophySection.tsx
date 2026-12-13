import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function PhilosophySection() {
  return (
    <section className="relative min-h-[700px] overflow-hidden bg-[#282824] text-white">
      <Image src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2200&q=88" alt="Warm light moving across a minimal architectural interior" fill sizes="100vw" className="object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/15" />
      <div className="section-shell relative z-10 flex min-h-[700px] flex-col justify-center py-24">
        <Reveal><p className="eyebrow text-white/75">Our point of view</p><h2 className="display-title mt-7 max-w-5xl text-5xl sm:text-7xl lg:text-[6.8rem]">Every Space Has a Story.<br /><span className="italic text-[#d1b88f]">We Design Its Next Chapter.</span></h2><p className="mt-8 max-w-xl text-sm leading-7 text-white/75 sm:text-base">We believe the spaces around us shape the lives we lead. Our role is to imagine what a place can become, and bring that possibility quietly into focus.</p><Link href="/studio" className="button-outline mt-8">Our philosophy <ArrowRight size={15} /></Link></Reveal>
      </div>
    </section>
  );
}
