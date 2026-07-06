import { skillGroups } from "@/lib/data";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import SkillBar from "../ui/SkillBar";
import GlassCard from "../ui/GlassCard";

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="section-shell">
      <SectionHeading
        eyebrow="Skills"
        title="Technical toolkit"
        description="Languages, frameworks, and tools I use to take a project from idea to production."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <GlassCard key={group.category}>
            <div className="mb-6 flex items-baseline justify-between">
              <h3 className="font-display text-lg font-semibold text-ink-100">
                {group.category}
              </h3>
              <span className="font-mono text-[11px] text-ink-700">{group.note}</span>
            </div>
            <div className="space-y-5">
              {group.skills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
}
