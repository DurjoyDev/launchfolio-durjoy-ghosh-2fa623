"use client";

import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "var(--color-primary)" }}>Projects</span>
          <h2 className="text-4xl font-bold text-white">Featured Projects</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          
        <div key={0} className="group p-1 rounded-2xl border border-white/5 hover:border-white/15 transition-all hover:-translate-y-1 overflow-hidden" style={{ background: "var(--color-card-bg)" }}>
          <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1779989064/launchfolio/projects-pic/jh5i2rgpqq4bet0jae5g.png" alt="AutoCP" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          <div className="p-5">
            <h3 className="text-lg font-bold text-white mb-2">AutoCP</h3>
            <p className="text-sm text-gray-500 mb-4 line-clamp-2">An AI-based platform for creating competitive programming problems with automated testcase generation and validation using advanced language models.</p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2.5 py-0.5 rounded-full text-xs border border-white/10 text-gray-400">React.js</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs border border-white/10 text-gray-400">Node.js</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs border border-white/10 text-gray-400">Express.js</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs border border-white/10 text-gray-400">MongoDB</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs border border-white/10 text-gray-400">Fine Tune</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs border border-white/10 text-gray-400">Hugging Face</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs border border-white/10 text-gray-400">Gemini API</span>
            </div>
            <div className="flex gap-4">
              <a href="https://auto-cp.vercel.app/" target="_blank" className="flex items-center gap-1.5 text-sm font-medium hover:opacity-80 transition-opacity" style={{ color: "var(--color-primary)" }}><ExternalLink className="w-4 h-4" /> Live Demo</a>
              <a href="https://github.com/DurjoyGH/AutoCP" target="_blank" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-white transition-colors"><Github className="w-4 h-4" /> GitHub</a>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}