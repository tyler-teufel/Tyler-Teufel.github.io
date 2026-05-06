"use client";

import { motion } from "framer-motion";
import Terminal from "@/components/ui/Terminal";
import { SITE, EDUCATION } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        min-h-screen flex flex-col items-center justify-center
        px-4 py-20 pt-24 md:pt-20
        relative overflow-hidden
      "
    >
      {/* Subtle grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(var(--color-border) 1px, transparent 1px),
            linear-gradient(90deg, var(--color-border) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          opacity: 0.15,
        }}
      />

      {/* Radial gradient focal glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, color-mix(in srgb, var(--color-accent-teal) 6%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col gap-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-2"
        >
          <span className="section-label">hello, world</span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] leading-tight">
            <span className="text-[var(--color-accent-teal)] glow-teal">{SITE.name}</span>
          </h1>
          <p className="font-mono text-base md:text-lg text-[var(--color-text-muted)]">
            {SITE.title} @{" "}
            <span className="text-[var(--color-accent-amber)]">{SITE.company}</span>
            <span className="text-[var(--color-text-faint)]"> · {SITE.location}</span>
          </p>
          <p className="font-sans text-sm text-[var(--color-text-muted)] max-w-lg">
            {EDUCATION.school} &rsquo;{EDUCATION.graduated.slice(-2)}{" "}
            · GPA {EDUCATION.gpa.concentrated} · {EDUCATION.honors}
          </p>
        </motion.div>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Terminal />
        </motion.div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap gap-3"
        >
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="
              font-mono text-sm px-5 py-2.5 rounded
              border border-[var(--color-accent-teal)]
              text-[var(--color-accent-teal)]
              hover:bg-[color-mix(in_srgb,var(--color-accent-teal)_10%,transparent)]
              transition-colors duration-150
            "
          >
            // view experience
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              font-mono text-sm px-5 py-2.5 rounded
              border border-[var(--color-border)]
              text-[var(--color-text-muted)]
              hover:text-[var(--color-text-primary)]
              hover:border-[var(--color-text-muted)]
              transition-colors duration-150
            "
          >
            // github ↗
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="
              font-mono text-sm px-5 py-2.5 rounded
              bg-[var(--color-accent-teal)]
              text-[var(--color-bg-deep)]
              font-semibold
              hover:opacity-90
              transition-opacity duration-150
            "
          >
            // get in touch
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        aria-hidden
      >
        <span className="font-mono text-[10px] text-[var(--color-text-faint)] tracking-widest uppercase">
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[var(--color-text-faint)] to-transparent"
        />
      </motion.div>
    </section>
  );
}
