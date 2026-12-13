import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { StudioIntro } from "@/components/home/StudioIntro";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { StatsSection } from "@/components/home/StatsSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "ATELIER NOIR — Spaces That Tell Stories",
  description: "An independent architecture and interior design studio creating considered homes, destinations and spaces for gathering.",
};

export default function HomePage() {
  return <><HeroSection /><StudioIntro /><ServicesSection /><FeaturedProjects /><StatsSection /><PhilosophySection /><Testimonials /><ContactCTA /></>;
}
