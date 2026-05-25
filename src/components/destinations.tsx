"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Clock, DollarSign, ArrowRight } from "lucide-react";

export default function Destinations() {
  const destinations = [
    {
      index: "01",
      country: "Ireland",
      tagline: "The Silicon Valley of Europe",
      description:
        "Study in a safe, welcoming country known for world-class research, leading multinational tech hubs, and a 2-year post-study work visa.",
      intake: "Sept / January",
      workPermit: "Up to 2 Years",
      cost: "€10k - €25k/year",
      color: "from-emerald-500 to-green-600",
      accent: "bg-emerald-500",
    },
    {
      index: "02",
      country: "Germany",
      tagline: "Engineering & Innovation Hub",
      description:
        "Access tuition-free education at public universities, strong industrial links, and robust engineering, tech, and automotive career paths.",
      intake: "Oct / March",
      workPermit: "Up to 1.5 Years",
      cost: "Free - €3k/year",
      color: "from-amber-500 to-red-600",
      accent: "bg-amber-500",
    },
    {
      index: "03",
      country: "France",
      tagline: "Culture, Business & Fashion Capitals",
      description:
        "Renowned business schools and grand ecoles offering management programs, luxury brand placements, and generous living subsidies.",
      intake: "Sept / February",
      workPermit: "Up to 2 Years",
      cost: "€5k - €18k/year",
      color: "from-blue-600 to-indigo-700",
      accent: "bg-blue-600",
    },
    {
      index: "04",
      country: "United Kingdom",
      tagline: "Legacy Academics & Global Standards",
      description:
        "Home to prestigious institutions, shorter course durations (1-yr Masters), and a 2-year post-study Graduate Route work visa.",
      intake: "Sept / Jan / May",
      workPermit: "2 Years",
      cost: "£12k - £28k/year",
      color: "from-purple-600 to-pink-600",
      accent: "bg-purple-600",
    },
    {
      index: "05",
      country: "Canada",
      tagline: "Welcoming Community & PGWP Paths",
      description:
        "Highly ranked universities, co-op work options, and highly structured paths to Permanent Residency through PGWP.",
      intake: "Sept / Jan / May",
      workPermit: "1 to 3 Years",
      cost: "$15k - $35k/year",
      color: "from-red-500 to-rose-600",
      accent: "bg-red-500",
    },
    {
      index: "06",
      country: "United States",
      tagline: "Global Tech Pioneers & Ivy Leagues",
      description:
        "Pioneering research facilities, flexible curriculums, OPT extensions for STEM graduates, and vast career opportunities.",
      intake: "August / January",
      workPermit: "1 to 3 Years",
      cost: "$20k - $45k/year",
      color: "from-sky-500 to-blue-700",
      accent: "bg-sky-500",
    },
  ];

  return (
    <section id="destinations" className="py-28 relative overflow-hidden bg-background transition-colors duration-300">
      
      {/* Background radial accent */}
      <div className="absolute top-[15%] left-[-15%] w-[450px] h-[450px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title Wrap */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary dark:text-indigo-300 text-xs font-black uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Global Destinations
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground dark:text-white leading-[1.12]">
              Discover Your Ideal <br className="hidden sm:inline" />
              Study <span className="text-gradient">Destination.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-base leading-relaxed md:mb-2 font-medium">
            Aventis Global partners with accredited institutions globally to provide streamlined admission channels.
          </p>
        </div>

        {/* Destinations Stack/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: idx * 0.08 }}
              whileHover={{ y: -8, scale: 1.015 }}
              className="group relative h-[400px] rounded-[2.5rem] bg-card border border-border overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              {/* Colored Backdrop Gradient Mesh on hover */}
              <div className={`absolute inset-0 bg-gradient-to-tr ${dest.color} opacity-[0.02] group-hover:opacity-[0.07] transition-opacity duration-500`} />

              {/* Shimmer line */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none animate-shimmer" />

              {/* Decorative Corner Glow */}
              <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl ${dest.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />

              {/* Card Main Info */}
              <div className="absolute inset-0 p-9 flex flex-col justify-between z-10 transition-transform duration-500 group-hover:-translate-y-2">
                <div>
                  {/* Top Row: Country index & label */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-3xl font-black text-primary/30 dark:text-primary/45 font-mono leading-none">
                      {dest.index}
                    </span>
                    <span className="text-[10px] font-black tracking-widest uppercase text-muted-foreground">
                      Destination
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl font-extrabold text-foreground dark:text-white mb-2 group-hover:text-primary transition-colors">
                    {dest.country}
                  </h3>
                  <p className="text-xs font-bold text-gradient mb-4">
                    {dest.tagline}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {dest.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs font-black uppercase tracking-wider text-foreground/80 dark:text-white/80 group-hover:text-primary transition-colors flex items-center gap-1.5">
                    Explore Details
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>

              {/* Stats Hover overlay: Slide up sheet */}
              <div className="absolute inset-x-0 bottom-0 h-44 bg-background/90 dark:bg-card/95 border-t border-border backdrop-blur-xl translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20 p-7 flex flex-col justify-center">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="flex flex-col items-center gap-1 border-r border-border/80 pr-1">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-[10px] font-black text-muted-foreground uppercase mt-2 leading-none">Intakes</span>
                    <span className="text-[11px] font-bold text-foreground/90 mt-1">{dest.intake}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 border-r border-border/80 px-1">
                    <GraduationCap className="w-5 h-5 text-accent" />
                    <span className="text-[10px] font-black text-muted-foreground uppercase mt-2 leading-none">Work Visa</span>
                    <span className="text-[11px] font-bold text-foreground/90 mt-1 truncate max-w-full">{dest.workPermit}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 pl-1">
                    <DollarSign className="w-5 h-5 text-emerald-500" />
                    <span className="text-[10px] font-black text-muted-foreground uppercase mt-2 leading-none">Avg Fees</span>
                    <span className="text-[11px] font-bold text-foreground/90 mt-1 truncate max-w-full px-0.5">{dest.cost}</span>
                  </div>
                </div>
              </div>

              {/* Card Top Border Line Accent on Hover */}
              <div className={`absolute top-0 left-0 w-0 h-1.5 ${dest.accent} group-hover:w-full transition-all duration-500`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
