"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Github, ExternalLink } from "lucide-react";
import { Project } from "@/lib/data";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass glass-hover flex h-full flex-col rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] text-accent-cyan">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-ink-100">
            {project.name}
          </h3>
        </div>
        <div className="flex shrink-0 gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} source code on GitHub`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-white/10"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live demo`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-white/10"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <p className="mb-5 text-sm leading-relaxed text-ink-500">{project.description}</p>

      <div className="mb-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ink-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className="mt-auto space-y-2 border-t border-white/[0.06] pt-5">
        {project.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-ink-500">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-blue" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
