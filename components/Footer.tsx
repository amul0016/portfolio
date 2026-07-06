import { Github, Linkedin, Mail } from "lucide-react";
import { personal, navLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="section-shell !py-14">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold gradient-text">
              {personal.name}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-500">
              {personal.titles.join(" · ")} based in {personal.location}.
            </p>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-700">
              Navigate
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-500 transition-colors hover:text-ink-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-700">
              Connect
            </p>
            <div className="flex gap-3">
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-full"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-full"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-full"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="connector-line my-8" aria-hidden="true" />

        <p className="text-center text-xs text-ink-700">
          © {year} {personal.name}. Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
