"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/hooks/use-theme";
import { Sun, Moon, ArrowUpRight, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Destinations", href: "#destinations" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
  ];

  // Mobile Menu List Animation Options
  const menuVariants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
    opened: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.07,
        delayChildren: 0.1,
      },
    },
  } as const;

  const linkVariants = {
    closed: { opacity: 0, y: -20 },
    opened: { opacity: 1, y: 0 },
  } as const;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "glassmorphism-navbar py-4 shadow-lg shadow-black/5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo with interactive hover spin */}
          <Link href="/" className="flex items-center gap-2.5 group relative z-50">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary via-indigo-600 to-accent flex items-center justify-center text-white shadow-md shadow-primary/20 group-hover:rotate-[360deg] transition-transform duration-700">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80 dark:from-white dark:to-zinc-300">
              AVENTIS <span className="text-gradient">GLOBAL</span>
            </span>
          </Link>

          {/* Desktop Nav Links with Sliding Pill Background */}
          <nav className="hidden md:flex items-center gap-1.5 bg-secondary/20 dark:bg-zinc-900/30 p-1.5 rounded-2xl border border-border/40">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative text-xs font-bold uppercase tracking-wider text-foreground/75 hover:text-primary transition-colors px-4 py-2.5 rounded-xl"
              >
                <span className="relative z-10">{link.name}</span>
                <AnimatePresence>
                  {hoveredIndex === idx && (
                    <motion.span
                      layoutId="navHoverBg"
                      className="absolute inset-0 bg-background dark:bg-zinc-900 shadow-sm border border-border/80 rounded-xl -z-0"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </AnimatePresence>
              </a>
            ))}
          </nav>

          {/* Right Actions Menu */}
          <div className="hidden md:flex items-center gap-5 relative z-50">
            
            {/* Theme Toggle Button with custom icons transition */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-border bg-card text-foreground/80 hover:text-primary hover:border-primary/40 hover:scale-105 active:scale-95 transition-all shadow-sm cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-yellow-500 animate-pulse" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-600" />
              )}
            </button>

            {/* Sliding text CTA button */}
            <a
              href="#cta"
              className="relative overflow-hidden group bg-foreground text-background dark:bg-white dark:text-black font-extrabold text-sm px-6 py-3.5 rounded-xl flex items-center gap-2.5 shadow-md shadow-foreground/5 hover:scale-103 transition-all duration-300"
            >
              <div className="relative h-5 overflow-hidden flex flex-col justify-start">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-5">
                  Book Free Assessment
                </span>
                <span className="absolute left-0 top-5 inline-block transition-transform duration-300 group-hover:-translate-y-5">
                  Book Free Assessment
                </span>
              </div>
              <div className="relative w-4 h-4 overflow-hidden">
                <ArrowUpRight className="w-4 h-4 absolute top-0 left-0 transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
                <ArrowUpRight className="w-4 h-4 absolute -bottom-4 -left-4 transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
              </div>
            </a>
          </div>

          {/* Mobile menu trigger & theme controls */}
          <div className="flex md:hidden items-center gap-3 relative z-50">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg flex items-center justify-center border border-border bg-card text-foreground"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4.5 h-4.5 text-yellow-500" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-indigo-600" />
              )}
            </button>
            
            {/* Custom morphing SVG hamburger menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-lg flex items-center justify-center border border-border bg-card text-foreground cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              <svg width="18" height="18" viewBox="0 0 18 18">
                <motion.line
                  x1="2"
                  y1="5"
                  x2="16"
                  y2="5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  animate={{
                    y1: mobileMenuOpen ? 9 : 5,
                    y2: mobileMenuOpen ? 9 : 5,
                    rotate: mobileMenuOpen ? 45 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 25 }}
                  style={{ originX: "9px", originY: "9px" }}
                />
                <motion.line
                  x1="2"
                  y1="9"
                  x2="16"
                  y2="9"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  animate={{
                    opacity: mobileMenuOpen ? 0 : 1,
                  }}
                  transition={{ duration: 0.15 }}
                />
                <motion.line
                  x1="2"
                  y1="13"
                  x2="16"
                  y2="13"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  animate={{
                    y1: mobileMenuOpen ? 9 : 13,
                    y2: mobileMenuOpen ? 9 : 13,
                    rotate: mobileMenuOpen ? -45 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 25 }}
                  style={{ originX: "9px", originY: "9px" }}
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="opened"
            exit="closed"
            className="fixed inset-0 w-full h-screen z-45 bg-background/95 dark:bg-zinc-950/98 backdrop-blur-2xl flex flex-col justify-center px-10 md:hidden"
          >
            <div className="flex flex-col gap-8 max-w-sm mt-12">
              <span className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">
                Navigation
              </span>
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <motion.div key={link.name} variants={linkVariants}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-3xl font-black text-foreground hover:text-primary transition-colors block py-1"
                    >
                      {link.name}
                    </a>
                  </motion.div>
                ))}
                
                <hr className="border-border/60 my-2" />
                
                <motion.div variants={linkVariants}>
                  <a
                    href="#cta"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full justify-center bg-primary hover:bg-primary/95 text-white font-extrabold text-center py-4.5 rounded-2xl flex items-center gap-2 shadow-lg shadow-primary/20"
                  >
                    Book Assessment
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
