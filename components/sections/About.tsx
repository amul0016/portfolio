import { Code2, Rocket, Database, Sparkles } from "lucide-react";
import { personal, stats } from "@/lib/data";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";

const pillars = [
  {
    icon: Code2,
    title: "Full Stack Engineering",
    body: "Building end-to-end products with React, Next.js, FastAPI and Node.js.",
  },
  {
    icon: Sparkles,
    title: "Applied AI",
    body: "Adding practical AI features — chat assistants, forecasting, and classification.",
  },
  {
    icon: Database,
    title: "Data-First Design",
    body: "Modeling schemas in PostgreSQL and MySQL that stay clean as products grow.",
  },
  {
    icon: Rocket,
    title: "Ship & Iterate",
    body: "REST APIs and interfaces built to go from prototype to production quickly.",
  },
];

export default function About() {
  return (
    <AnimatedSection id="about" className="section-shell">
      <SectionHeading
        eyebrow="About"
        title="Turning ideas into working software"
        description={personal.about}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((pillar) => (
          <GlassCard key={pillar.title} className="h-full">
            <pillar.icon className="mb-4 h-6 w-6 text-accent-cyan" aria-hidden="true" />
            <h3 className="mb-2 font-display text-base font-semibold text-ink-100">
              {pillar.title}
            </h3>
            <p className="text-sm leading-relaxed text-ink-500">{pillar.body}</p>
          </GlassCard>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-2 gap-6 rounded-2xl glass p-8 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-3xl font-bold gradient-text sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-ink-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
