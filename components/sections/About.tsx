"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, GraduationCap, Target, Coffee } from "lucide-react";
import { personal } from "@/lib/data";

const facts = [
  { icon: MapPin, label: "Location", value: personal.location },
  { icon: GraduationCap, label: "Degree", value: "B.Tech ECE · CGPA 8.2" },
  { icon: Target, label: "Goal", value: "Data Scientist & ML Engineer" },
  { icon: Coffee, label: "Fuelled by", value: "Curiosity & Code" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            01 / About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ letterSpacing: "-0.02em" }}>
            The person behind the code
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="space-y-4 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
              <p>
                I&apos;m a final-year Electronics & Communication Engineering student at{" "}
                <span style={{ color: "var(--text)" }}>Arya College, Jaipur</span>, with a
                clear obsession: making machines learn from data to do useful things.
              </p>
              <p>
                My work spans the full ML pipeline — from raw data wrangling and EDA to
                model training, evaluation, and deployment. I&apos;ve interned at{" "}
                <span style={{ color: "var(--accent-2)" }}>Celebal Technologies</span>, where I
                earned a performance score of 45/50, and competed in national hackathons including
                GDSC Study Jam and Stacks Full Stack Bootcamp.
              </p>
              <p>
                Outside of ML, I&apos;m drawn to problems at the intersection of technology and
                social impact — which led me to build a blockchain-powered food security
                network and an educational simulation platform.
              </p>
            </div>

            <div className="mt-8 flex gap-3 flex-wrap">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl text-sm font-medium border transition-all hover:scale-105"
                style={{ borderColor: "var(--border-hover)", color: "var(--text)", background: "var(--surface)" }}
              >
                GitHub →
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105 text-white"
                style={{ background: "var(--accent)" }}
              >
                LinkedIn →
              </a>
            </div>
          </motion.div>

          {/* Fact cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="grid grid-cols-2 gap-4"
          >
            {facts.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="card-glass p-5"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                  style={{ background: "var(--accent-glow)" }}
                >
                  <Icon size={16} style={{ color: "var(--accent)" }} />
                </div>
                <p className="text-xs mb-1 font-medium tracking-wide" style={{ color: "var(--text-subtle)" }}>
                  {label}
                </p>
                <p className="text-sm font-medium" style={{ color: "var(--text)" }}>
                  {value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
