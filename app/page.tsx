"use client";

import { useState } from "react";
import FormEditor from "../components/FormEditor";
import MarkdownPreview from "@/components/MarkdownPreview";
import { FileText } from "lucide-react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "Vanness",
    role: "Fullstack Developer",
    bio: "Saya membangun solusi digital yang berdampak.",
    github: "",
    skills: "React, Next.js, TypeScript",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050505] to-[#0a0a0a] text-[#EDEDED] font-sans">
      <header className="bg-gradient-to-r from-[#0a0a0a] to-[#111] border-b border-[#1a1a1a] p-6 mb-8 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent"><FileText className="inline w-6 h-6 mr-2" />V-Readme<span className="text-blue-500"> Generator</span></h1>
          <div className="flex gap-4">
            <button className="text-sm text-gray-400 hover:text-white transition flex items-center gap-2">
             Reset
            </button>
            <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:from-blue-600 hover:to-blue-700 transition flex items-center gap-2 shadow-md">
             Copy Markdown
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6">
            <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-8 shadow-sm">
              <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-6">Informasi Dasar</h2>
              <FormEditor formData={formData} setFormData={setFormData} />
            </div>
          </div>

          {/* Sisi Kanan: Preview */}
          <div className="sticky top-10">
            <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-8 overflow-hidden">
              <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-6">Preview GitHub</h2>
              <MarkdownPreview data={formData} />
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gradient-to-r from-[#0a0a0a] to-[#111] border-t border-[#1a1a1a] p-6 mt-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-gray-400">
            © 2026 V-Readme Generator Built By Vanness.
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="https://github.com/VANNESS56" className="text-gray-400 hover:text-white transition">
              GitHub
            </a>
            <a href="https://linkedin.com" className="text-gray-400 hover:text-white transition">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
