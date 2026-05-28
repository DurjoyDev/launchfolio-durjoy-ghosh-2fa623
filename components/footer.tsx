"use client";

import { Github, Linkedin, Twitter, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <p className="text-xl font-bold text-white mb-3">Durjoy Ghosh</p>
          <p className="text-sm text-gray-500 leading-relaxed">Software Engineer</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white mb-4">Navigation</p>
          <div className="flex flex-col gap-2">
            <a href="#about" className="text-sm text-gray-500 hover:text-white transition-colors">About</a>
            <a href="#skills" className="text-sm text-gray-500 hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="text-sm text-gray-500 hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="text-sm text-gray-500 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-white mb-4">Connect</p>
          <div className="flex flex-col gap-3">
            <a href="https://github.com/DurjoyGH" target="_blank" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><Github className="w-4 h-4" /><span>GitHub</span></a>
            <a href="https://linkedin.com/in/durjoy-ghosh-just" target="_blank" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><Linkedin className="w-4 h-4" /><span>LinkedIn</span></a>
            <a href="https://www.tarinprosadghosh.me/" target="_blank" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><Globe className="w-4 h-4" /><span>Website</span></a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-700">© 2026 Durjoy Ghosh</p>
        <p className="text-xs text-gray-700">Built with <span style={{ color: "var(--color-primary)" }}>LaunchFolio</span></p>
      </div>
    </footer>
  );
}