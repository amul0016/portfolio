"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, Github, Linkedin, MapPin, ArrowRight } from "lucide-react";
import { personal } from "@/lib/data";
import ParticleBackground from "../ParticleBackground";
import TypingText from "../ui/TypingText";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-grad-mesh pt-28"
    >
      <ParticleBackground />

      {/* Ambient gradient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-accent-blue/25 blur-[100px] animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-accent-purple/25 blur-[110px] animate-float"
      />

      <div className="section-shell relative z-10 !py-0">
        <div className="mx-auto grid max-w-5xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-ink-300"
            >
              <MapPin className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
              {personal.location}
              <span className="node-dot" aria-hidden="true" />
              <span className="text-accent-cyan">Available for work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{personal.name}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-lg text-ink-300 sm:text-xl"
            >
              <TypingText words={personal.titles} />
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto mt-5 max-w-xl text-ink-500 lg:mx-0"
            >
              {personal.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <a href="#contact" className="btn-primary">
                Hire Me <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={personal.resumeUrl}
                download
                className="btn-secondary"
              >
                Download Resume <Download className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex justify-center lg:justify-end"
          >
            <div className="relative h-56 w-56 sm:h-72 sm:w-72 animate-float">
              {/* Rotating gradient ring behind the photo */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan opacity-70 blur-md animate-pulse-soft"
              />
              <div className="glass relative h-full w-full overflow-hidden rounded-full border-2 border-white/10 p-1.5">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src="/images/profile.jpg"
                    alt={`${personal.name}, ${personal.titles.join(" and ")}`}
                    fill
                    priority
                    sizes="(min-width: 640px) 288px, 224px"
                    className="object-cover"
                  />
                </div>
              </div>
              {/* Small status node echoing the site's connection motif */}
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full glass border border-white/10"
              >
                <span className="node-dot" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-700"
        aria-hidden="true"
      >
        <div className="flex h-9 w-5 justify-center rounded-full border border-white/15 pt-2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-accent-cyan"
          />
        </div>
      </motion.div>
    </section>
  );
}

