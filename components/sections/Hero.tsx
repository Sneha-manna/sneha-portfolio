"use client";

import { motion } from "framer-motion";
import { GitFork, Link, Mail, ArrowDown, Sparkles } from "lucide-react";
import { personal } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Ambient orbs */}
      <div
        className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: "var(--accent-glow)", animation: "pulse-glow 4s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: "var(--accent-2-glow)", animation: "pulse-glow 5s ease-in-out infinite 1s" }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center max-w-4xl mx-auto px-6"
      >
        {/* Badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2 mb-8">
          <span
            className="px-4 py-2 rounded-full text-xs font-medium border"
            style={{
              background: "var(--accent-glow)",
              borderColor: "rgba(124,106,245,0.3)",
              color: "var(--accent)",
            }}
          >
            <Sparkles size={12} className="inline mr-1.5" />
            Open to opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-7xl font-bold tracking-tight mb-4"
          style={{ letterSpacing: "-0.03em" }}
        >
          <span style={{ color: "var(--text)" }}>Sneha </span>
          <span className="gradient-text">Manna</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={item}
          className="text-xl sm:text-2xl font-medium mb-6"
          style={{ color: "var(--text-muted)" }}
        >
          Data Scientist &amp;{" "}
          <span style={{ color: "var(--accent-2)" }}>ML Engineer</span>
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ color: "var(--text-subtle)" }}
        >
          ECE student at Arya College, Jaipur — turning raw data into intelligent systems
          that solve real-world problems.
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={item} className="flex flex-wrap justify-center gap-3 mb-12">
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl font-medium text-sm text-white transition-all hover:scale-105 active:scale-95"
            style={{ background: "var(--accent)" }}
          >
            View my work
          </a>
          <a
            href="mailto:snehamanna515@gmail.com"
            className="px-6 py-3 rounded-xl font-medium text-sm border transition-all hover:scale-105 active:scale-95"
            style={{
              borderColor: "var(--border-hover)",
              color: "var(--text)",
              background: "var(--surface)",
            }}
          >
            Get in touch
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div variants={item} className="flex justify-center gap-4 mb-16">
          {[
            { icon: GitFork, href: personal.github, label: "GitHub" },
            { icon: Link, href: personal.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 flex items-center justify-center rounded-xl border transition-all hover:scale-110 hover:-translate-y-0.5"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-muted)",
                background: "var(--surface)",
              }}
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div variants={item} className="grid grid-cols-3 gap-4 max-w-sm mx-auto mb-12">
          {[
            { label: "CGPA", value: "8.2" },
            { label: "Projects", value: "3+" },
            { label: "Intern Score", value: "45/50" },
          ].map(({ label, value }) => (
            <div key={label} className="card-glass p-4 text-center" style={{ borderRadius: "12px" }}>
              <p className="text-2xl font-bold gradient-text">{value}</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-subtle)" }}>{label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ animation: "float 2s ease-in-out infinite" }}
      >
        <ArrowDown size={18} style={{ color: "var(--text-subtle)" }} />
      </motion.div>
    </section>
  );
}
