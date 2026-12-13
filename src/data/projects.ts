import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "the-stillwater-house", title: "The Stillwater House", location: "Amalfi Coast, Italy", category: "Residential", year: "2025",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=88", imageAlt: "Sunlit contemporary villa opening onto the sea",
    intro: "A quiet retreat set into the dramatic contours of the Amalfi coastline, where architecture is shaped by light, landscape and the unhurried rhythms of the Mediterranean.",
    concept: "The home follows the natural fall of the land. Pale local stone, deep loggias and carefully framed openings create a dialogue between shelter and horizon, while a restrained palette lets the changing coastal light take the lead.",
    area: "680 m²", scope: "Architecture · Interior · Landscape", featured: true,
    gallery: [
      { src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85", alt: "Limestone villa facade and terrace", aspect: "wide" },
      { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1300&q=85", alt: "Warm minimal living room in natural materials", aspect: "portrait" },
      { src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85", alt: "Quiet interior with sculptural furniture", aspect: "wide" },
    ],
  },
  {
    slug: "casa-oliva", title: "Casa Oliva", location: "Mallorca, Spain", category: "Interior Design", year: "2024",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=88", imageAlt: "Earth-toned Mediterranean interior with natural textures",
    intro: "A considered reinvention of a rural finca, balancing its centuries-old character with an understated contemporary sensibility.",
    concept: "Rather than erase the traces of time, the intervention brings them into focus. Hand-finished plaster, reclaimed oak and tactile linen sit beside original stonework, making every room feel collected, calm and connected to place.",
    area: "420 m²", scope: "Interior Architecture · Styling", featured: true,
    gallery: [
      { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85", alt: "Courtyard connection between home and landscape", aspect: "wide" },
      { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1300&q=85", alt: "Natural oak and limestone living space", aspect: "portrait" },
      { src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85", alt: "Softly lit, textured interior detail", aspect: "wide" },
    ],
  },
  {
    slug: "atelier-meridian", title: "Atelier Meridian", location: "Copenhagen, Denmark", category: "Commercial", year: "2025",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=88", imageAlt: "Contemporary creative studio with timber and daylight",
    intro: "A new kind of workplace for a design-minded collective: open enough to invite exchange, intimate enough to support focus.",
    concept: "A sequence of threshold spaces organizes the studio without closing it off. Oak joinery, translucent glass and a measured palette of mineral tones give the interior warmth, while daylight moves freely through the plan.",
    area: "1,150 m²", scope: "Workplace Strategy · Architecture · Interior", featured: true,
    gallery: [
      { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85", alt: "Open workplace with natural light and planting", aspect: "wide" },
      { src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1300&q=85", alt: "Collaborative table within a modern studio", aspect: "portrait" },
      { src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85", alt: "Thoughtful workspace material palette", aspect: "wide" },
    ],
  },
  {
    slug: "the-kin-house", title: "The Kin House", location: "Kyoto, Japan", category: "Hospitality", year: "2023",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1800&q=88", imageAlt: "Serene boutique hospitality retreat surrounded by greenery",
    intro: "An intimate guesthouse shaped around the Japanese idea of omotenashi: hospitality expressed through attention, restraint and care.",
    concept: "A sequence of quiet rooms and garden views turns arrival into a gradual unfolding. Cedar, charred timber and handmade paper create a layered material story, while the plan offers each guest a sense of privacy and belonging.",
    area: "980 m²", scope: "Hospitality Concept · Architecture · Interiors", featured: true,
    gallery: [
      { src: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1800&q=85", alt: "Boutique inn nestled in a green setting", aspect: "wide" },
      { src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1300&q=85", alt: "Calm guest room with natural finishes", aspect: "portrait" },
      { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85", alt: "Quiet lounge with warm wood accents", aspect: "wide" },
    ],
  },
];

export const projectCategories = ["All Projects", "Residential", "Commercial", "Hospitality", "Interior Design"] as const;
