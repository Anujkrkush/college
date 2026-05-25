"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Search, GraduationCap, Globe, BookOpen, Calendar, Star, Compass, Award } from "lucide-react";

export default function Hero() {
  const [activeTab, setActiveTab] = useState("universities");

  // Floating country badges config with custom offsets, sizes, and delays
  const floatingBadges = [
    { country: "Netherlands", emoji: "🇳🇱", x: "8%", y: "18%", delay: 0, scale: 1 },
    { country: "Australia", emoji: "🇦🇺", x: "80%", y: "22%", delay: 0.8, scale: 1.05 },
    { country: "Japan", emoji: "🇯🇵", x: "5%", y: "58%", delay: 1.5, scale: 0.95 },
    { country: "Canada", emoji: "🇨🇦", x: "85%", y: "52%", delay: 0.4, scale: 1.1 },
    { country: "Germany", emoji: "🇩🇪", x: "12%", y: "82%", delay: 2, scale: 1 },
    { country: "Ireland", emoji: "🇮🇪", x: "78%", y: "80%", delay: 1.2, scale: 1.05 },
    { country: "USA", emoji: "🇺🇸", x: "32%", y: "8%", delay: 0.6, scale: 1.1 },
    { country: "UK", emoji: "🇬🇧", x: "62%", y: "12%", delay: 1.8, scale: 0.95 },
  ];

  // Floating abstract icons for extra premium feel
  const abstractFloats = [
    { icon: Compass, x: "20%", y: "45%", delay: 0.3, size: "w-5 h-5", color: "text-indigo-400" },
    { icon: Award, x: "72%", y: "48%", delay: 1.1, size: "w-6 h-6", color: "text-cyan-400" },
  ];

  const searchData = {
    universities: [
      {
        label: "Search By University Name*",
        placeholder: "Search Here",
        options: ["Harvard University", "Stanford University", "MIT", "Oxford University", "Trinity College Dublin", "Technical University of Munich"],
      },
      {
        label: "Select a Study Destination",
        placeholder: "Select Study Destination",
        options: ["Ireland", "Germany", "France", "USA", "UK", "Canada"],
      },
    ],
    courses: [
      {
        label: "Select Subjects*",
        placeholder: "Select Course",
        options: ["Computer Science & AI", "Business Administration", "Engineering & Tech", "Medicine & Bio", "Data Science & Stats"],
      },
      {
        label: "Study Level*",
        placeholder: "Select Level",
        options: ["Bachelor's Degree", "Master's Degree", "PhD / Doctorate"],
      },
      {
        label: "Study Destination*",
        placeholder: "Select Destination",
        options: ["Ireland", "Germany", "France", "USA", "UK", "Canada"],
      },
    ],
    scholarships: [
      {
        label: "Search By University Name*",
        placeholder: "Search Here",
        options: ["Harvard University", "Stanford University", "MIT", "Oxford University", "Trinity College Dublin"],
      },
      {
        label: "Select a Study Destination",
        placeholder: "Select Study Destination",
        options: ["Ireland", "Germany", "France", "USA", "UK", "Canada"],
      },
    ],
    events: [
      {
        label: "Select City",
        placeholder: "Select City",
        options: ["London", "Berlin", "Paris", "New York", "Dublin", "Toronto"],
      },
      {
        label: "Select Month",
        placeholder: "Select Month",
        options: ["January", "April", "May", "September", "October"],
      },
      {
        label: "Select Study Destination",
        placeholder: "Select Destination",
        options: ["Ireland", "Germany", "France", "USA", "UK", "Canada"],
      },
    ],
  };

  const tabs = [
    { id: "universities", name: "Universities", icon: GraduationCap },
    { id: "courses", name: "Courses", icon: BookOpen },
    { id: "scholarships", name: "Scholarships", icon: Globe },
    { id: "events", name: "Events", icon: Calendar },
  ];

  // Framer Motion entry settings
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  } as const;

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden mesh-gradient-bg">
      
      {/* 🌊 High-End Animated Background Drifting Spheres */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -100, 50, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[8%] left-[5%] w-[380px] h-[380px] rounded-full bg-gradient-to-br from-primary/20 to-purple-500/25 blur-[100px] glow-glow"
        />
        <motion.div
          animate={{
            x: [0, -60, 80, 0],
            y: [0, 80, -80, 0],
            scale: [1, 0.95, 1.15, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[10%] right-[3%] w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-accent/20 to-indigo-600/20 blur-[120px] glow-glow"
        />
        <motion.div
          animate={{
            y: [0, -50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[40%] left-[45%] w-[180px] h-[180px] rounded-full bg-pink-500/10 blur-[80px]"
        />
      </div>

      {/* 🚀 Main Layout Wrap */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 grid grid-cols-1 gap-14 items-center text-center mt-4">
        
        {/* Animated Contents */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative max-w-4xl mx-auto"
        >
          {/* 🎈 Floating Country Badges (Desktop Only) */}
          {floatingBadges.map((badge, idx) => (
            <motion.div
              key={idx}
              className="hidden lg:flex absolute items-center gap-2.5 px-4.5 py-3 rounded-2xl glassmorphism shadow-lg cursor-pointer hover:-translate-y-1 transition-all duration-300"
              style={{ left: badge.x, top: badge.y, scale: badge.scale }}
              animate={{ 
                y: [0, -12, 0],
                rotate: [0, idx % 2 === 0 ? 1.5 : -1.5, 0]
              }}
              transition={{
                y: {
                  duration: 5 + (idx % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: badge.delay,
                },
                rotate: {
                  duration: 6 + (idx % 2),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: badge.delay,
                }
              }}
            >
              <span className="text-xl select-none">{badge.emoji}</span>
              <span className="text-xs font-extrabold text-foreground/80 dark:text-white/80">{badge.country}</span>
            </motion.div>
          ))}

          {/* 🌀 Additional Abstract Floating Parallax Objects */}
          {abstractFloats.map((float, idx) => {
            const Icon = float.icon;
            return (
              <motion.div
                key={idx}
                className="hidden lg:flex absolute items-center justify-center w-10 h-10 rounded-full glassmorphism shadow-md"
                style={{ left: float.x, top: float.y }}
                animate={{ 
                  y: [0, 8, 0],
                  scale: [1, 1.08, 1]
                }}
                transition={{
                  duration: 4.5 + idx,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: float.delay,
                }}
              >
                <Icon className={`${float.size} ${float.color} opacity-80`} />
              </motion.div>
            );
          })}

          {/* Tagline Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary dark:text-indigo-300 text-xs font-black uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Top Global Study Spots
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-black tracking-tight mb-8 leading-[1.05] text-foreground dark:text-white"
          >
            Explore Top Study Abroad <br className="hidden sm:inline" />
            <span className="text-gradient drop-shadow-sm">Destinations.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-xl text-muted-foreground/90 max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
          >
            Aventis Global helps you explore top study abroad destinations, offering diverse programs, customized admissions counseling, and visa support.
          </motion.p>

          {/* CTAs & Trust Score Grid */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center gap-6 mb-16"
          >
            {/* Sliding text CTA button */}
            <a
              href="#cta"
              className="relative overflow-hidden group bg-primary hover:bg-primary/95 text-white font-extrabold text-base px-9 py-4.5 rounded-full flex items-center gap-2.5 shadow-xl shadow-primary/25 hover:scale-105 transition-all duration-300 z-10"
            >
              <div className="relative h-6 overflow-hidden flex flex-col justify-start">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-6">
                  Book A Free Profile Assessment
                </span>
                <span className="absolute left-0 top-6 inline-block transition-transform duration-300 group-hover:-translate-y-6">
                  Book A Free Profile Assessment
                </span>
              </div>
              <div className="relative w-4 h-4 overflow-hidden">
                <ArrowUpRight className="w-4 h-4 absolute top-0 left-0 transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
                <ArrowUpRight className="w-4 h-4 absolute -bottom-4 -left-4 transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
              </div>
            </a>

            {/* ⭐ Startup Trust Indicators */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-background flex items-center justify-center text-[9px] font-black text-white">S</div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 border border-background flex items-center justify-center text-[9px] font-black text-white">M</div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-yellow-400 to-amber-500 border border-background flex items-center justify-center text-[9px] font-black text-white">T</div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 border border-background flex items-center justify-center text-[9px] font-black text-white">A</div>
              </div>
              <div className="text-left leading-none">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-extrabold text-foreground">4.9/5</span>
                  <div className="flex text-amber-500">
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                </div>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block mt-0.5">
                  Trusted by 10k+ scholars
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* 💳 Polished Glassmorphism Cards Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
          className="w-full max-w-5xl mx-auto rounded-[2.2rem] glassmorphism p-7 sm:p-9 shadow-2xl relative border-t-2 border-white/20 dark:border-white/5 overflow-hidden"
        >
          {/* Glass reflect streak */}
          <div className="absolute top-[-100%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/5 to-transparent rotate-45 pointer-events-none -z-10" />

          {/* Tabs Selector Header */}
          <div className="flex flex-wrap gap-2.5 border-b border-border/50 pb-6 mb-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5.5 py-3.5 rounded-2xl font-extrabold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-primary text-white shadow-lg shadow-primary/35 scale-102"
                      : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.name}
                </button>
              );
            })}
          </div>

          {/* Active Tab Form Content */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-6 items-end text-left">
            {searchData[activeTab as keyof typeof searchData].map((field, idx) => (
              <div key={idx} className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-foreground/80 tracking-widest uppercase px-1">
                  {field.label}
                </label>
                <div className="relative group">
                  <select className="w-full h-14 bg-background/60 dark:bg-muted/70 hover:bg-background/90 dark:hover:bg-muted/90 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-2xl px-5 text-sm font-semibold text-foreground/90 appearance-none cursor-pointer outline-none transition-all duration-300">
                    <option value="" disabled selected>
                      {field.placeholder}
                    </option>
                    {field.options.map((opt, oIdx) => (
                      <option key={oIdx} value={opt} className="bg-card text-foreground">
                        {opt}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground border-l border-border pl-3.5 group-hover:text-primary transition-colors">
                    <ArrowUpRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>
            ))}

            {/* Adjusted Columns & Search Buttons */}
            {searchData[activeTab as keyof typeof searchData].length === 3 && (
              <div className="md:col-span-3 mt-4 md:mt-0 flex justify-end">
                <button className="h-14 px-9 bg-foreground text-background dark:bg-white dark:text-black hover:scale-102 hover:shadow-xl rounded-2xl font-black flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer w-full md:w-auto">
                  <Search className="w-5 h-5" />
                  Search Course Databases
                </button>
              </div>
            )}

            {searchData[activeTab as keyof typeof searchData].length !== 3 && (
              <div>
                <button className="h-14 px-9 bg-foreground text-background dark:bg-white dark:text-black hover:scale-102 hover:shadow-xl rounded-2xl font-black flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer w-full">
                  <Search className="w-5 h-5" />
                  Search Database
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
