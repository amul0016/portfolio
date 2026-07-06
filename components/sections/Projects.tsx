import { projects } from "@/lib/data";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../ui/ProjectCard";

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="section-shell">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        description="A mix of AI-assisted platforms and machine learning experiments, built end to end."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </AnimatedSection>
  );
}
