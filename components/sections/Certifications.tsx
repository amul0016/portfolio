import { Award } from "lucide-react";
import { certifications } from "@/lib/data";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";

export default function Certifications() {
  return (
    <AnimatedSection id="certifications" className="section-shell">
      <SectionHeading eyebrow="Certifications" title="Credentials" />

      <div className="grid gap-5 sm:grid-cols-2">
        {certifications.map((cert) => (
          <GlassCard key={cert.name} className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue/20 to-accent-purple/20">
              <Award className="h-5 w-5 text-accent-cyan" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-base font-semibold text-ink-100">
                {cert.name}
              </h3>
              <p className="text-sm text-ink-500">{cert.issuer}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
}
