"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Award } from "lucide-react";
import { experience, education, certifications } from "@/lib/data";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 px-6" ref={ref} style={{ background: "var(--bg-2)" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            04 / Experience & Education
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ letterSpacing: "-0.02em" }}>
            Where I&apos;ve grown
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Experience */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-6" style={{ color: "var(--text-subtle)" }}>
              Work Experience
            </h3>
            {experience.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
                className="card-glass p-6 mb-4"
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "var(--accent-glow)" }}
                    >
                      <Briefcase size={15} style={{ color: "var(--accent)" }} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "var(--text)" }}>{exp.role}</p>
                      <p className="text-xs" style={{ color: "var(--accent-2)" }}>{exp.company}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span
                      className="text-xs px-2 py-1 rounded-md"
                      style={{ background: "var(--bg-3)", color: "var(--text-subtle)", border: "1px solid var(--border)" }}
                    >
                      {exp.period}
                    </span>
                    <p className="mt-1 text-xs font-semibold gradient-text">{exp.score} ★</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      <span style={{ color: "var(--accent)", marginTop: "2px", flexShrink: 0 }}>›</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Certifications */}
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4 mt-8" style={{ color: "var(--text-subtle)" }}>
              Certifications
            </h3>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  className="card-glass p-4 flex items-center gap-3"
                >
                  <Award size={16} style={{ color: "var(--accent-2)", flexShrink: 0 }} />
                  <div>
                    <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{cert.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-subtle)" }}>{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-6" style={{ color: "var(--text-subtle)" }}>
              Education
            </h3>
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className="card-glass p-6 mb-4"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg font-bold gradient-text"
                    style={{ background: "var(--accent-glow)", border: "1px solid rgba(124,106,245,0.2)" }}
                  >
                    A
                  </div>
                  <div>
                    <p className="font-semibold text-sm leading-snug" style={{ color: "var(--text)" }}>{edu.degree}</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--accent)" }}>{edu.institution}</p>
                    <p className="text-xs" style={{ color: "var(--text-subtle)" }}>{edu.location}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Period", val: edu.period },
                    { label: "CGPA", val: edu.cgpa },
                    { label: "Semester", val: edu.semester },
                  ].map(({ label, val }) => (
                    <div
                      key={label}
                      className="p-3 rounded-xl text-center"
                      style={{ background: "var(--bg-3)", border: "1px solid var(--border)" }}
                    >
                      <p className="text-xs font-bold gradient-text">{val}</p>
                      <p className="text-xs mt-1" style={{ color: "var(--text-subtle)" }}>{label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Hackathons / Training */}
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4 mt-8" style={{ color: "var(--text-subtle)" }}>
              Hackathons & Training
            </h3>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="card-glass p-5"
            >
              <div className="space-y-2.5">
                {[
                  "Global Institute of Technology, Jaipur Hackathon",
                  "Arya College Idea-Thon",
                  "Google Developer Student Club (GDSC) Study Jam",
                  "Stacks Full Stack Bootcamp",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
                    <span style={{ color: "var(--accent-2)", marginTop: "2px", flexShrink: 0 }}>◈</span>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
