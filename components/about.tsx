"use client";

import { Github, Linkedin, Twitter } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "var(--color-primary)" }}>About Me</span>
        <h2 className="text-4xl font-bold text-white mb-6">About Me</h2>
        <p className="text-gray-400 leading-relaxed mb-8 max-w-2xl mx-auto">Hi, I'm Durjoy Ghosh, a Software Engineer specializing in full-stack development. I craft performant web applications using React.js, Next.js, and Node.js, with a keen eye for responsive design and scalable architecture. My passion lies in solving complex problems with clean, efficient code.</p>
        <p className="text-gray-500 mb-12">With expertise in JavaScript, TypeScript, and Python, I thrive in dynamic environments where innovation meets precision. My projects reflect a blend of robust backend systems and intuitive frontend interfaces, all built with a glassmorphism-inspired aesthetic.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="https://github.com/DurjoyGH" target="_blank" className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 transition-all hover:-translate-y-0.5"><Github className="w-4 h-4" /><span>GitHub</span></a>
            <a href="https://linkedin.com/in/durjoy-ghosh-just" target="_blank" className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 transition-all hover:-translate-y-0.5"><Linkedin className="w-4 h-4" /><span>LinkedIn</span></a>
        </div>
      </div>
    </section>
  );
}