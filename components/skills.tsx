"use client";

import { SiReact, SiNextdotjs, SiCss, SiHtml5, SiNodedotjs, SiExpress, SiDocker, SiNginx, SiGithubactions, SiJavascript, SiTypescript, SiPython, SiCplusplus, SiTailwindcss, SiMongodb, SiMysql, SiPostgresql } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { Boxes, Binary } from "lucide-react";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "var(--color-primary)" }}>Skills</span>
          <h2 className="text-4xl font-bold text-white">Tech Toolkit</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          
        <div key={0} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiReact className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">React.js</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={1} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiNextdotjs className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">Next.js</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={2} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiCss className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">CSS</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={3} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiHtml5 className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">HTML</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={4} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiNodedotjs className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">Node.js</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={5} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiExpress className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">Express.js</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={6} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiDocker className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">Docker</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={7} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><FaAws className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">AWS</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={8} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiNginx className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">Nginx</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={9} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiGithubactions className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">CI/CD</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={10} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiJavascript className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">JavaScript</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={11} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiTypescript className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">TypeScript</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={12} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiPython className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">Python</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={13} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiCplusplus className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">C++</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={14} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><Boxes className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">OOP</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={15} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><Binary className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">DSA</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={16} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiTailwindcss className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">TailwindCSS</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={17} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiMongodb className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">MongoDB</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={18} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiMysql className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">MySQL</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>

        <div key={19} className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors" style={{ background: "var(--color-card-bg)" }}>
          <span style={{ color: "var(--color-primary)" }}><SiPostgresql className="w-5 h-5" /></span>
          <span className="text-sm font-medium text-white">PostgreSQL</span>
          <span className="text-xs text-gray-600 ml-auto capitalize">intermediate</span>
        </div>
        </div>
      </div>
    </section>
  );
}