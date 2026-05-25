"use client";

import React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function CTA() {
  const benefits = [
    "Free Profile Analysis",
    "Course Match Recommendation",
    "Financial Planning Estimate",
  ];

  return (
    <section id="cta" className="py-24 relative overflow-hidden bg-background transition-colors duration-300">
      
      {/* Visual background accents */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Curved Card Container */}
        <div className="relative rounded-[3.5rem] bg-zinc-950 text-white overflow-hidden py-16 px-8 sm:px-16 md:py-24 text-center border border-zinc-800/80 shadow-2xl">
          {/* Ambient Glows */}
          <div className="absolute top-0 left-[-20%] w-[500px] h-[500px] bg-indigo-500/15 rounded-full blur-[110px] pointer-events-none" />
          <div className="absolute bottom-0 right-[-20%] w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[110px] pointer-events-none" />

          {/* Shimmer line */}
          <div className="absolute inset-0 opacity-10 pointer-events-none animate-shimmer" />

          {/* Tagline */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-zinc-300 text-xs font-black uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Let's Get Started
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6 max-w-3xl mx-auto leading-tight">
            Ready to Kickstart Your <br className="hidden sm:inline" />
            Study Abroad <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Journey?</span>
          </h2>

          {/* Subtext */}
          <p className="text-zinc-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-medium">
            Schedule a free 1-on-1 profile evaluation with our admissions experts today and map your academic pathway.
          </p>

          {/* Benefits Bullet List */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-zinc-300 text-sm font-bold">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {/* Double sliding text button */}
          <div className="flex justify-center">
            <a
              href="mailto:consult@aventisglobal.com"
              className="relative overflow-hidden group bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-extrabold text-base px-8 py-4.5 rounded-2xl flex items-center gap-2.5 shadow-xl shadow-indigo-500/25 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-6 overflow-hidden flex flex-col justify-start">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-6">
                  Book a Consultation
                </span>
                <span className="absolute left-0 top-6 inline-block transition-transform duration-300 group-hover:-translate-y-6">
                  Book a Consultation
                </span>
              </div>
              <div className="relative w-4 h-4 overflow-hidden">
                <ArrowUpRight className="w-4 h-4 absolute top-0 left-0 transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
                <ArrowUpRight className="w-4 h-4 absolute -bottom-4 -left-4 transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
