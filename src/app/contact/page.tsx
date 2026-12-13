import type { Metadata } from "next";
import { ArrowUpRight, Camera } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Contact", description: "Tell ATELIER NOIR about your architecture, interior or hospitality project." };

export default function ContactPage() {
  return <>
    <section className="section-shell pb-14 pt-36 sm:pb-20 sm:pt-48"><p className="eyebrow">Begin a conversation</p><h1 className="display-title mt-6 max-w-5xl text-6xl sm:text-8xl">Let’s make<br />room for possibility.</h1><p className="mt-8 max-w-2xl text-sm leading-7 text-[#77746e] sm:text-base">We would love to hear what you are planning. Share a little about your project and a member of our studio will be in touch.</p></section>
    <section className="section-shell grid gap-14 pb-24 lg:grid-cols-[.65fr_1.35fr] lg:gap-24">
      <Reveal className="space-y-9">
        <div><p className="eyebrow">Studio London</p><p className="mt-4 text-sm leading-7">18 Clerkenwell Road<br />London EC1M 5PQ<br />United Kingdom</p><a className="text-link mt-4" href="https://maps.google.com/?q=Clerkenwell+London" target="_blank" rel="noreferrer">View on map <ArrowUpRight size={14} /></a></div>
        <div className="border-t border-black/10 pt-6"><p className="eyebrow">Contact</p><a className="mt-4 block text-sm hover:text-[#a68a64]" href="mailto:studio@ateliernoir.example">studio@ateliernoir.example</a><a className="mt-2 block text-sm hover:text-[#a68a64]" href="tel:+442079460218">+44 (0)20 7946 0218</a></div>
        <div className="border-t border-black/10 pt-6"><p className="eyebrow">Follow along</p><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm hover:text-[#a68a64]"><Camera size={16} /> Instagram <ArrowUpRight size={14} /></a></div>
        <p className="border-t border-black/10 pt-6 text-xs leading-6 text-[#77746e]">We work internationally and welcome enquiries from everywhere. For press and collaborations, please use the studio email above.</p>
      </Reveal>
      <Reveal delay={.1}><ContactForm /></Reveal>
    </section>
  </>;
}
