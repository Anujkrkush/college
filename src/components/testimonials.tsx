"use client";

import React from "react";
import { Star, GraduationCap } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Saurabh Sharma",
      destination: "Germany",
      university: "Technical University of Munich",
      course: "M.Sc. in Robotics & AI",
      stars: 5,
      text: "The guidance I received for Germany was outstanding. Aventis Global helped me draft a winning SOP and prepare for the university interviews. Best decision ever!",
      avatar: "SS",
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      name: "Emma Fitzgerald",
      destination: "Ireland",
      university: "Trinity College Dublin",
      course: "M.Sc. in Data Science",
      stars: 5,
      text: "Aventis Global streamlined my application to TCD. Their visa counseling team is incredibly professional and made the entire process stress-free.",
      avatar: "EF",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      name: "Rohan Patel",
      destination: "Canada",
      university: "University of Waterloo",
      course: "B.Sc. in Computer Science",
      stars: 5,
      text: "I was confused between the US and Canada. The detailed profile evaluation at Aventis showed me the right co-op pathways in Waterloo. Truly personalized service.",
      avatar: "RP",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      name: "Ananya Iyer",
      destination: "France",
      university: "HEC Paris",
      course: "Master in Management",
      stars: 5,
      text: "Securing admission to HEC Paris felt impossible, but their mock interviews and essay reviews gave me the edge. Amazing support from start to finish!",
      avatar: "AI",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      name: "Marcus Vane",
      destination: "United Kingdom",
      university: "University of Edinburgh",
      course: "MBA (Finance)",
      stars: 5,
      text: "The team is extremely knowledgeable about the UK university system. They guided me on scholarship opportunities that funded 30% of my education.",
      avatar: "MV",
      gradient: "from-rose-500 to-red-500",
    },
  ];

  return (
    <section id="testimonials" className="py-28 bg-secondary/30 dark:bg-zinc-950/20 relative overflow-hidden transition-colors duration-300">
      
      {/* Decorative Blur */}
      <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute top-[10%] right-[-5%] w-[300px] h-[300px] bg-accent/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 mb-16">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary dark:text-indigo-300 text-xs font-black uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Scholars Stories
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground dark:text-white mb-6">
            Hear From Our <span className="text-gradient">Global Scholars.</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Thousands of students have successfully transitioned to international academic pathways with our end-to-end consulting.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Marquee */}
      <div className="relative flex overflow-x-hidden w-full py-6 border-y border-border bg-background/50 dark:bg-card/25 backdrop-blur-sm">
        {/* Row 1 - Left direction */}
        <div className="animate-marquee flex whitespace-nowrap gap-8 hover:[animation-play-state:paused] py-2">
          {[...testimonials, ...testimonials].map((item, idx) => (
            <div
              key={idx}
              className="w-[380px] shrink-0 inline-block bg-card border border-border rounded-[2rem] p-7 shadow-xl whitespace-normal transition-all hover:scale-101 hover:border-primary/40 duration-300"
            >
              {/* Rating stars */}
              <div className="flex gap-1.5 mb-5 text-amber-500">
                {Array.from({ length: item.stars }).map((_, sIdx) => (
                  <Star key={sIdx} className="w-4 h-4 fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-foreground/80 dark:text-zinc-300 text-sm leading-relaxed mb-6 font-medium italic">
                "{item.text}"
              </p>

              {/* Student Bio */}
              <div className="flex items-center gap-4 border-t border-border pt-5 mt-auto">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center font-extrabold text-sm uppercase shadow-sm`}>
                  {item.avatar}
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-foreground dark:text-white">
                    {item.name}
                  </h4>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                    <GraduationCap className="w-3.5 h-3.5 text-accent" />
                    {item.university}
                  </p>
                  <p className="text-[10px] text-primary font-black uppercase tracking-wider mt-1">
                    {item.course}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </section>
  );
}
