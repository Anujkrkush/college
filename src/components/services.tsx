"use client";

import React from "react";
import { motion } from "framer-motion";
import { Home, Award, FileCheck, FileText, PlaneTakeoff, Users, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      name: "Affordable Accommodation",
      details: "Find safe, comfortable, and affordable student accommodation options near your university.",
      icon: Home,
      color: "from-blue-500/10 to-indigo-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
      accent: "bg-blue-500",
    },
    {
      name: "Scholarship Guidance",
      details: "Maximize your chances of receiving merit-based and need-based financial aid and scholarships.",
      icon: Award,
      color: "from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      accent: "bg-amber-500",
    },
    {
      name: "Visa Processing",
      details: "Navigate complex immigration regulations with our high-success-rate visa counseling and filing.",
      icon: FileCheck,
      color: "from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      accent: "bg-emerald-500",
    },
    {
      name: "Document Prep & SOPs",
      details: "Craft compelling Statements of Purpose (SOPs), resumes, and secure strong Letters of Recommendation.",
      icon: FileText,
      color: "from-purple-500/10 to-pink-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
      accent: "bg-purple-500",
    },
    {
      name: "Pre-Departure Support",
      details: "Prepare for life abroad with detailed orientations covering banking, insurance, and cultural adaptation.",
      icon: PlaneTakeoff,
      color: "from-cyan-500/10 to-blue-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
      accent: "bg-cyan-500",
    },
    {
      name: "University Counseling",
      details: "Get personalized guidance on selecting the right academic course based on your budget and profile.",
      icon: Users,
      color: "from-rose-500/10 to-red-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
      accent: "bg-rose-500",
    },
  ];

  return (
    <section id="services" className="py-28 bg-secondary/30 dark:bg-zinc-950/20 relative overflow-hidden transition-colors duration-300">
      
      {/* Background ambient lighting */}
      <div className="absolute top-[25%] right-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[450px] h-[450px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary dark:text-indigo-300 text-xs font-black uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Our Offerings
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground dark:text-white leading-[1.12]">
            Guiding Your Global <br />
            Education <span className="text-gradient">Journey.</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 100, damping: 15, delay: idx * 0.08 }}
                whileHover={{ y: -8, scale: 1.015 }}
                className="group relative bg-card hover:bg-card/90 border border-border rounded-[2rem] p-8.5 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Internal Shimmer & Accent Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none animate-shimmer" />
                <div className={`absolute -top-10 -right-10 w-36 h-36 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-all duration-500 blur-2xl -z-10`} />

                {/* Icon Box */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${service.color} flex items-center justify-center mb-7 border transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Text and Description */}
                <h3 className="text-xl font-extrabold text-foreground dark:text-white mb-4 group-hover:text-primary transition-colors">
                  {service.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.details}
                </p>

                {/* Action Link */}
                <a
                  href="#cta"
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-primary group-hover:text-accent transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                {/* Card Top Border Line Accent on Hover */}
                <div className={`absolute top-0 left-0 w-0 h-1.5 ${service.accent} group-hover:w-full transition-all duration-500`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
