import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({ eyebrow, title, description, className = "" }: { eyebrow: string; title: string; description?: string; className?: string }) {
  return (
    <Reveal className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display-title mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-7xl text-balance">{title}</h2>
      {description && <p className="mt-6 max-w-xl text-sm leading-7 text-[#77746e] sm:text-base">{description}</p>}
    </Reveal>
  );
}
