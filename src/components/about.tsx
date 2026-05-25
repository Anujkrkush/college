"use client";

import React from "react";
import { CheckCircle2, ArrowUpRight, GraduationCap, ShieldCheck, Globe2 } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const features = [
    "Tailored Educational Pathways",
    "End-to-End Guidance Support",
    "Global University Network Access",
  ];

  return (
    <section id="about" className="py-28 relative overflow-hidden bg-dot-pattern bg-background transition-colors duration-300">
      {/* Visual background accents */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Typography & Action */}
          <div>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary dark:text-indigo-300 text-xs font-black uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Behind Aventis
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground dark:text-white leading-[1.12] mb-8">
              Behind Every Student’s Journey Is a Team Dedicated to Making Study Abroad <span className="text-gradient">Simple.</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              At Aventis Global, we believe education has no boundaries. Our team of experienced global consultants works around the clock to align your academic goals with top-ranked international universities, ensuring a rewarding post-study life.
            </p>

            {/* Checklists */}
            <ul className="flex flex-col gap-4.5 mb-10">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-foreground/90 font-bold text-sm sm:text-base group cursor-default">
                  <CheckCircle2 className="w-5 h-5 text-primary group-hover:scale-110 transition-transform shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* Premium Button */}
            <a
              href="#cta"
              className="relative overflow-hidden group inline-flex bg-foreground text-background dark:bg-white dark:text-black font-extrabold text-sm px-8 py-4.5 rounded-2xl items-center gap-2 hover:scale-103 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-5 overflow-hidden flex flex-col justify-start">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-5">
                  More About Our Mission
                </span>
                <span className="absolute left-0 top-5 inline-block transition-transform duration-300 group-hover:-translate-y-5">
                  More About Our Mission
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

          {/* Right Column: Dynamic interactive stats grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            
            {/* Ambient background glow strictly for card elements */}
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-[100px] pointer-events-none -z-10" />

            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="rounded-[2rem] border border-border bg-card p-8 flex flex-col justify-between h-60 shadow-xl hover:shadow-2xl relative overflow-hidden group transition-all duration-300"
            >
              {/* Shimmer element */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none animate-shimmer" />
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[4rem] group-hover:scale-110 transition-transform" />
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-6">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-4xl sm:text-5xl font-black text-foreground dark:text-white mb-2 tracking-tight group-hover:text-primary transition-colors">
                  15k+
                </h4>
                <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest leading-none">
                  Placed Scholars
                </p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="rounded-[2rem] border border-border bg-card p-8 flex flex-col justify-between h-60 shadow-xl hover:shadow-2xl relative overflow-hidden group transition-all duration-300"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none animate-shimmer" />
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-[4rem] group-hover:scale-110 transition-transform" />
              <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-4xl sm:text-5xl font-black text-foreground dark:text-white mb-2 tracking-tight group-hover:text-accent transition-colors">
                  99%
                </h4>
                <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest leading-none">
                  Visa Approval Rate
                </p>
              </div>
            </motion.div>

            {/* Card 3 (Span 2) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="sm:col-span-2 rounded-[2rem] border border-border bg-card p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center min-h-36 shadow-xl hover:shadow-2xl relative overflow-hidden group transition-all duration-300"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none animate-shimmer" />
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-bl-[4rem] group-hover:scale-110 transition-transform" />
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 flex items-center justify-center shrink-0">
                  <Globe2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-foreground dark:text-white mb-1 group-hover:text-primary transition-colors">
                    50+ Destination Countries
                  </h4>
                  <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
                    Broad global network covering English-speaking and European study hotspots.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
