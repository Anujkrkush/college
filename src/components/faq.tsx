"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What services do you provide for study abroad?",
      answer:
        "We provide comprehensive, end-to-end support for your international education journey. This includes career mapping, university and course shortlisting, Statement of Purpose (SOP) & Letter of Recommendation (LOR) reviews, scholarship identification, full visa processing support, and post-admission support such as pre-departure briefings and accommodation search.",
    },
    {
      question: "When is the right time to start the application process?",
      answer:
        "The ideal time to start is 8 to 12 months before your intended intake. For example, if you plan to study in Europe/US in September, you should start shortlisting universities and preparing test requirements (like IELTS, TOEFL, GRE) in the previous October to December. Early applications optimize your chances of getting university and visa slots, as well as securing scholarship funding.",
    },
    {
      question: "Do you assist with scholarships and financial aid?",
      answer:
        "Yes, our admissions counseling service identifies and applies for eligible university-specific scholarships, national-level grants, and third-party fellowships. We guide you on creating merit applications and preparing interview strategies to improve your financial aid probability.",
    },
    {
      question: "What is your student visa approval rate?",
      answer:
        "We maintain a visa approval rate of over 99%. Our dedicated visa filing team carefully reviews all documents, financial proofs, source-of-income statements, and prepares students through simulated visa interview sessions to ensure complete compliance with local immigration requirements.",
    },
    {
      question: "How do you help with student accommodation and part-time jobs?",
      answer:
        "Once you secure your admission, we connect you with vetted student accommodation providers and flat-sharing portals in your destination country. We also offer pre-departure guidance on legal work permit limits, resume writing standards local to the target country, and strategies for finding on-campus and off-campus part-time roles.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-28 relative overflow-hidden bg-dot-pattern bg-background transition-colors duration-300">
      
      {/* Background glow */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary dark:text-indigo-300 text-xs font-black uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Support Center
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground dark:text-white leading-tight">
            Frequently Asked <span className="text-gradient">Questions.</span>
          </h2>
        </div>

        {/* Collapsible FAQ list */}
        <div className="space-y-5">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className="border border-border rounded-[2rem] bg-card overflow-hidden transition-all duration-300 hover:border-primary/25 shadow-md hover:shadow-lg"
              >
                {/* Header Switch */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 sm:p-8.5 text-left font-extrabold text-base sm:text-lg text-foreground hover:text-primary transition-colors cursor-pointer select-none outline-none"
                >
                  <span className="pr-5 leading-tight">{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full border border-border flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? "bg-primary text-white border-primary rotate-180" : "text-muted-foreground bg-secondary/50"}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-8 sm:px-8.5 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-border/40 pt-5 bg-secondary/15 dark:bg-zinc-900/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
