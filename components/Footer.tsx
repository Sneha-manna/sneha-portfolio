"use client";

import { GitFork, Link, Mail } from "lucide-react";
import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      className="py-10 px-6 border-t"
      style={{ borderColor: "var(--border)", background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-sm">
            <span className="gradient-text">Sneha Manna</span>
          </p>
          <p className="text-xs mt-1" style={{ color: "var(--text-subtle)" }}>
            Data Scientist · ML Engineer · Jaipur, India
          </p>
        </div>

        <div className="flex items-center gap-4">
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
              className="w-8 h-8 flex items-center justify-center rounded-lg border transition-all hover:scale-110"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              <Icon size={14} />
            </a>
          ))}
        </div>

        <p className="text-xs" style={{ color: "var(--text-subtle)" }}>
          © {new Date().getFullYear()} Sneha Manna. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
