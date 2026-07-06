"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { personal } from "@/lib/data";
import { isValidEmail } from "@/lib/utils";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";

type Status = "idle" | "loading" | "success" | "error";

const contactDetails = [
  { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: personal.location, href: undefined },
  { icon: Github, label: "GitHub", value: "amul0016", href: personal.github },
  { icon: Linkedin, label: "LinkedIn", value: "Amul Dhote", href: personal.linkedin },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    if (!values.name.trim() || !values.message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name and message.");
      return;
    }
    if (!isValidEmail(values.email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please email me directly instead.");
    }
  }

  return (
    <AnimatedSection id="contact" className="section-shell">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together"
        description="Open to full stack and AI development roles, freelance work, and collaborations."
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <GlassCard className="lg:col-span-2">
          <h3 className="mb-6 font-display text-lg font-semibold text-ink-100">
            Get in touch
          </h3>
          <ul className="space-y-4">
            {contactDetails.map((detail) => (
              <li key={detail.label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5">
                  <detail.icon className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-ink-700">{detail.label}</p>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={detail.href.startsWith("http") ? "_blank" : undefined}
                      rel={detail.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="truncate text-sm text-ink-100 hover:text-accent-cyan"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="truncate text-sm text-ink-100">{detail.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="lg:col-span-3">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs text-ink-500">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-100 outline-none transition-colors focus:border-accent-purple/50"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs text-ink-500">
                  Your email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-100 outline-none transition-colors focus:border-accent-purple/50"
                  placeholder="jane@company.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-xs text-ink-500">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-100 outline-none transition-colors focus:border-accent-purple/50"
                placeholder="Tell me about your project or role..."
              />
            </div>

            <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto">
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...
                </>
              ) : (
                <>
                  Send message <Send className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>

            {status === "success" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                role="status"
                className="flex items-center gap-2 text-sm text-emerald-400"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Message sent — thanks for reaching out!
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                role="alert"
                className="flex items-center gap-2 text-sm text-red-400"
              >
                <AlertCircle className="h-4 w-4" aria-hidden="true" /> {errorMsg}
              </motion.p>
            )}
          </form>
        </GlassCard>
      </div>
    </AnimatedSection>
  );
}
