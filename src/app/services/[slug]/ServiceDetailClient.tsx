"use strict";
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Code, Cpu, Gauge, Globe, Rocket, ShieldAlert, Sparkles, Check, ChevronRight } from "lucide-react";

interface ServiceData {
  title: string;
  metaDesc: string;
  headline: string;
  subheading: string;
  overview: string;
  features: string[];
  techStack: string[];
  whyUs: string[];
}

interface ServiceDetailClientProps {
  service: ServiceData;
  slug: string;
}

export default function ServiceDetailClient({ service, slug }: ServiceDetailClientProps) {
  return (
    <div className="relative py-12 md:py-20 overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      {/* Background neon orbs */}
      <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Navigation Breadcrumb */}
        <div className="text-zinc-500 text-xs sm:text-sm mb-10 flex items-center space-x-2 font-bold select-none">
          <Link href="/" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/services" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Services</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-zinc-400 dark:text-zinc-300 truncate">{service.headline}</span>
        </div>

        {/* Hero Header */}
        <div className="max-w-4xl mb-16 sm:mb-24">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Specialized Agency Blueprint</span>
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-950 dark:text-white mb-6 leading-tight"
          >
            {service.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-zinc-700 dark:text-zinc-300 text-lg sm:text-xl font-bold leading-relaxed mb-6 bg-gradient-to-r from-cyan-650 to-violet-600 bg-clip-text text-transparent dark:from-cyan-400 dark:to-violet-400"
          >
            {service.subheading}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed font-medium"
          >
            {service.overview}
          </motion.p>
        </div>

        {/* Feature Grid and Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-24">
          {/* Main Deliverables Card */}
          <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/10 backdrop-blur-md space-y-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-violet-600" />
            
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white mb-2">Core Service Deliverables</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 pt-4">
              {service.features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex items-start space-x-3 text-zinc-700 dark:text-zinc-300 font-bold"
                >
                  <div className="w-5 h-5 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5 shadow-sm shadow-cyan-500/5">
                    <span className="text-[10px]">✓</span>
                  </div>
                  <span className="text-xs sm:text-sm leading-relaxed">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Technical Specs sidebar */}
          <div className="space-y-6">
            {/* Tech Stack Box */}
            <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-850 bg-white/60 dark:bg-zinc-950/40 shadow-md">
              <h3 className="text-zinc-950 dark:text-white font-black text-xs uppercase tracking-widest mb-5 flex items-center space-x-2.5">
                <Code className="w-4.5 h-4.5 text-cyan-600 dark:text-cyan-400" />
                <span>Primary Technology Stack</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <span key={tech} className="text-xs bg-zinc-50 border border-zinc-200 dark:bg-zinc-900/60 dark:border-zinc-800 px-3.5 py-1.5 rounded-xl text-zinc-750 dark:text-zinc-300 font-bold uppercase tracking-wider shadow-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Performance Indicators */}
            <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-850 bg-white/60 dark:bg-zinc-950/40 shadow-md">
              <h3 className="text-zinc-950 dark:text-white font-black text-xs uppercase tracking-widest mb-5 flex items-center space-x-2.5">
                <Gauge className="w-4.5 h-4.5 text-violet-600 dark:text-violet-400" />
                <span>Performance Quality</span>
              </h3>
              <ul className="space-y-3">
                {service.whyUs.map((point, idx) => (
                  <li key={idx} className="text-zinc-650 dark:text-zinc-400 text-xs sm:text-sm font-bold flex items-center space-x-2.5">
                    <div className="w-2 h-2 rounded-full bg-violet-600 dark:bg-violet-400 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact/CTA Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-14 rounded-[32px] border border-zinc-200 dark:border-white/5 bg-zinc-550/5 dark:bg-zinc-900/10 backdrop-blur-md text-center max-w-4xl mx-auto shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-violet-600" />

          <h2 className="text-2xl sm:text-4xl font-black mb-4 text-zinc-950 dark:text-white leading-tight">Scale Your Business Performance Today</h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mb-8 font-medium">
            Get a tailored proposal and layout mockup from our developers. Contact us for a free digital consultation.
          </p>
          <Link
            href={`/contact?interest=${encodeURIComponent(service.headline)}`}
            className="inline-flex items-center space-x-2 px-8 py-4 rounded-xl text-sm font-bold bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white transition-all duration-300 shadow-md shadow-cyan-500/10 cursor-pointer hover:scale-[1.02] active:scale-[0.99]"
          >
            <span>Request Free Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
