"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, Send } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted dark:bg-zinc-950 border-t border-border/80 pt-20 pb-8 text-foreground transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand column */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2 group self-start">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white shadow-md">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80 dark:from-white dark:to-zinc-300">
              AVENTIS <span className="text-gradient">GLOBAL</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Simplifying international education paths. Providing personalized counselling, profile shortlisting, visa guidance, and accommodation support.
          </p>
          {/* Social icons */}
          <div className="flex gap-4">
            {[
              {
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                ),
                href: "https://linkedin.com",
              },
              {
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                ),
                href: "https://twitter.com",
              },
              {
                icon: (
                  <svg
                    className="w-4 h-4 stroke-current fill-none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                ),
                href: "https://instagram.com",
              },
              {
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                  </svg>
                ),
                href: "https://facebook.com",
              },
            ].map((soc, idx) => {
              return (
                <a
                  key={idx}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/45 transition-colors"
                >
                  {soc.icon}
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-5">
          <h4 className="font-bold text-sm uppercase tracking-widest text-foreground dark:text-white">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-3">
            {[
              { name: "About Us", href: "#about" },
              { name: "Our Services", href: "#services" },
              { name: "Study Destinations", href: "#destinations" },
              { name: "Student Stories", href: "#testimonials" },
              { name: "FAQ", href: "#faq" },
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group"
                >
                  <span className="w-0.5 h-0.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div className="flex flex-col gap-5">
          <h4 className="font-bold text-sm uppercase tracking-widest text-foreground dark:text-white">
            Services
          </h4>
          <ul className="flex flex-col gap-3">
            {[
              "University Admission Counselling",
              "Visa Application Filing",
              "Statement of Purpose Prep",
              "Scholarship Identification",
              "Student Housing Search",
            ].map((serv) => (
              <li key={serv} className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer flex items-center gap-1 group">
                <span className="w-0.5 h-0.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                {serv}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Newsletter Column */}
        <div className="flex flex-col gap-6">
          <h4 className="font-bold text-sm uppercase tracking-widest text-foreground dark:text-white">
            Get In Touch
          </h4>
          <ul className="flex flex-col gap-3.5 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <span>consult@aventisglobal.com</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <span>+1 (800) 555-0199</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>100 Pine Street, San Francisco, CA 94111, USA</span>
            </li>
          </ul>

          {/* Newsletter Form */}
          <div className="flex flex-col gap-2.5 mt-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">
              Subscribe to updates
            </label>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 max-w-sm rounded-2xl bg-card border border-border p-1.5 focus-within:border-primary/45 transition-colors"
            >
              <input
                type="email"
                placeholder="Enter email"
                className="w-full bg-transparent border-0 px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-0"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-primary/95 hover:scale-102 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Bottom Row */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-border/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground text-center sm:text-left">
          &copy; {currentYear} Aventis Global. All rights reserved. Made with love for global learners.
        </p>
        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          <Link href="/privacy" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-primary transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
