import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";

export default function Education() {
  return (
    <AnimatedSection id="education" className="section-shell">
      <SectionHeading
        eyebrow="Education"
        title="Academic background"
      />

      <div className="relative mx-auto max-w-2xl border-l border-white/10 pl-8">
        {education.map((item) => (
          <div key={item.institution} className="relative pb-2">
            <span className="absolute -left-[41px] top-1 flex h-8 w-8 items-center justify-center rounded-full glass">
              <GraduationCap className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
            </span>
            <p className="eyebrow mb-2">{item.period}</p>
            <h3 className="font-display text-lg font-semibold text-ink-100">
              {item.degree}
            </h3>
            <p className="mt-1 text-ink-500">{item.institution}</p>
            <p className="mt-1 font-mono text-sm text-accent-blue">{item.meta}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
