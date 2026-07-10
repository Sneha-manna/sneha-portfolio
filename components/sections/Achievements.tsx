"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Award, Trophy, Zap } from "lucide-react";
import { achievements } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  star: Star,
  award: Award,
  trophy: Trophy,
  zap: Zap,
};

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            05 / Achievements
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ letterSpacing: "-0.02em" }}>
            Milestones
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((ach, i) => {
            const Icon = iconMap[ach.icon] ?? Star;
            return (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.09 }}
                className="card-glass p-6 group hover:scale-[1.02] transition-transform"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "var(--accent-glow)" }}
                >
                  <Icon size={18} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="font-semibold text-sm mb-2 leading-snug" style={{ color: "var(--text)" }}>
                  {ach.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {ach.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
