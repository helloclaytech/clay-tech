"use strict";
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Palette,
  Code2,
  Search,
  Cpu,
  Layers,
  Smartphone,
  Shield,
  ArrowRight,
  Sparkles,
  Check,
  Compass,
  Activity,
  Zap
} from "lucide-react";

const servicesList = [
  {
    icon: Palette,
    title: "Website Design",
    features: ["Professional UI Design", "Landing Pages", "Business Websites", "Responsive Design", "Wireframes", "Prototypes"],
    desc: "Crafting beautiful UI/UX designs focused on establishing immediate brand credibility and engaging visitors.",
    color: "from-cyan-500/20 to-blue-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30 shadow-cyan-500/5",
    glow: "shadow-cyan-500/10 border-cyan-500/20 hover:border-cyan-500/40"
  },
  {
    icon: Code2,
    title: "Web Development",
    features: ["Next.js & React Apps", "Angular & Vue Sites", "Node.js & Express API", "MongoDB & Databases", "REST APIs", "CMS Integration"],
    desc: "Writing secure, standard codebase templates with Next.js or React for maximum speed and scale.",
    color: "from-blue-500/20 to-indigo-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30 shadow-blue-500/5",
    glow: "shadow-blue-500/10 border-blue-500/20 hover:border-blue-500/40"
  },
  {
    icon: Search,
    title: "SEO Solutions",
    features: ["Technical SEO Audits", "Keyword Research", "Content Optimization", "Core Web Vitals Tuning", "Google Search Console", "Schema & Metadata", "Local SEO"],
    desc: "Scaling your search engine ranks naturally through core semantic structuring and speed optimizations.",
    color: "from-indigo-500/20 to-violet-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30 shadow-indigo-500/5",
    glow: "shadow-indigo-500/10 border-indigo-500/20 hover:border-indigo-500/40"
  },
  {
    icon: Cpu,
    title: "AI Solutions",
    features: ["AI Chatbots", "OpenAI GPT Integration", "Customer Support Bots", "Workflow Automation", "AI Agents", "Knowledge Base Systems"],
    desc: "Integrating intelligent GPT agents and bots to automate chat inquiries and operations.",
    color: "from-violet-500/20 to-fuchsia-500/10 text-violet-600 dark:text-violet-400 border-violet-500/30 shadow-violet-500/5",
    glow: "shadow-violet-500/10 border-violet-500/20 hover:border-violet-500/40"
  },
  {
    icon: Layers,
    title: "SaaS Development",
    features: ["CRM & Custom ERPs", "HRMS & Project Boards", "Inventory Software", "Admin Panels & Auth", "Secure Database Grids"],
    desc: "Custom operational software modules designed to run business platforms securely on cloud infrastructure.",
    color: "from-fuchsia-500/20 to-pink-500/10 text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-500/30 shadow-fuchsia-500/5",
    glow: "shadow-fuchsia-500/10 border-fuchsia-500/20 hover:border-fuchsia-500/40"
  },
  {
    icon: Smartphone,
    title: "Mobile Optimization",
    features: ["Responsive UI Grids", "Progressive Web Apps (PWA)", "Cross-browser Support", "Fast Mobile Touch Latency"],
    desc: "Engineering layouts that display flawlessly across all phone, tablet, and desktop viewports.",
    color: "from-pink-500/20 to-rose-500/10 text-pink-600 dark:text-pink-400 border-pink-500/30 shadow-pink-500/5",
    glow: "shadow-pink-500/10 border-pink-500/20 hover:border-pink-500/40"
  },
  {
    icon: Shield,
    title: "Maintenance & Support",
    features: ["Uptime Monitoring", "Cloud Backups", "Security Patches", "Bug Fixes", "Speed Optimization", "Content Updates"],
    desc: "Monthly servicing to keep your site updated, fully operational, and safe from unexpected bugs.",
    color: "from-rose-500/20 to-cyan-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30 shadow-rose-500/5",
    glow: "shadow-rose-500/10 border-rose-500/20 hover:border-rose-500/40"
  }
];

const industries = [
  "Manufacturing", "Healthcare", "Education", "Construction", "Retail",
  "Restaurants", "Real Estate", "Finance", "Logistics", "Travel",
  "Hotels", "Law Firms", "Automotive", "IT Companies", "Startups"
];

const seoPages = [
  { name: "Next.js Development Company", slug: "nextjs-development-company" },
  { name: "React Development Company", slug: "react-development-company" },
  { name: "Angular Development Company", slug: "angular-development-company" },
  { name: "Node.js Development Company", slug: "nodejs-development-company" },
  { name: "Web Design Company", slug: "web-design-company" },
  { name: "Website Development Company", slug: "website-development-company" },
  { name: "SEO Services", slug: "seo-services" },
  { name: "Technical SEO Expert", slug: "technical-seo" },
  { name: "Local SEO Specialist", slug: "local-seo" },
  { name: "AI Development Company", slug: "ai-development-company" },
  { name: "AI Chatbot Development", slug: "ai-chatbot-development" },
  { name: "SaaS Development Company", slug: "saas-development-company" },
  { name: "Landing Page Design", slug: "landing-page-design" },
  { name: "Website Maintenance Services", slug: "website-maintenance-services" },
  { name: "E-commerce Development", slug: "ecommerce-development" },
  { name: "Manufacturing Software Solutions", slug: "manufacturing-software-solutions" }
];

export default function Services() {
  return (
    <div className="relative py-16 md:py-24 overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      {/* Background Animated Blob */}
      <div className="clay-blob clay-blob-hero" aria-hidden="true" />

      {/* Dynamic Background Glow Rings */}
      <div className="absolute top-20 left-1/4 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] bg-gradient-to-tr from-cyan-500/10 to-violet-500/5 rounded-full blur-[100px] sm:blur-[130px] pointer-events-none" />
      <div className="absolute bottom-40 right-1/4 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] bg-gradient-to-tr from-violet-500/10 to-pink-500/5 rounded-full blur-[100px] sm:blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-28">
          <span className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Innovating Your Business</span>
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-black tracking-tight mb-6 leading-tight text-zinc-950 dark:text-white"
          >
            Our Technology <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Clay Tech provides cutting-edge digital development and marketing services configured to deliver maximum performance, scalability, and conversion.
          </motion.p>
        </div>

        {/* Services Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-28">
          {servicesList.map((svc, idx) => {
            const Icon = svc.icon;
            const isLast = idx === servicesList.length - 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`group flex flex-col justify-between rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/10 backdrop-blur-md hover:bg-white dark:hover:bg-zinc-900/40 p-6 sm:p-8 hover:shadow-xl ${svc.glow} transition-all duration-300 relative overflow-hidden ${
                  isLast ? "lg:col-span-3 lg:max-w-2xl lg:mx-auto lg:w-full" : ""
                }`}
              >
                {/* Neon accent top indicator */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-6 bg-gradient-to-tr ${svc.color} group-hover:scale-105 transition-transform duration-300`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-950 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {svc.title}
                  </h2>
                  <p className="text-zinc-650 dark:text-zinc-400 text-sm leading-relaxed mb-6 font-medium">
                    {svc.desc}
                  </p>
                  
                  {/* Features Bullet List */}
                  <ul className="space-y-3 mb-8 border-t border-zinc-200/60 dark:border-zinc-850 pt-6">
                    {svc.features.slice(0, 4).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-2.5 text-zinc-650 dark:text-zinc-300 text-xs sm:text-sm font-bold">
                        <Check className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?interest=${encodeURIComponent(svc.title)}`}
                  className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 group/link cursor-pointer"
                >
                  <span>Request Details</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Target Industries Grid */}
        <div className="py-20 border-t border-zinc-200/60 dark:border-white/5 mb-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-xs font-bold text-violet-600 dark:text-violet-400 uppercase rounded-full mb-4">
              <Activity className="w-3.5 h-3.5" />
              <span>Global Expertise</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mb-4 text-zinc-950 dark:text-white">Industries We Serve</h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed font-medium">
              Customized software interfaces configured for specialized business verticals and user expectations.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02, y: -2 }}
                className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 hover:border-cyan-500/30 hover:bg-white dark:hover:bg-zinc-900 text-center text-zinc-700 dark:text-zinc-300 font-extrabold text-xs sm:text-sm transition-all cursor-default shadow-sm"
              >
                {ind}
              </motion.div>
            ))}
          </div>
        </div>

        {/* SEO Landing Pages (16 Pages Catalog) */}
        <div className="py-16 border border-zinc-200/60 dark:border-white/5 bg-zinc-50/40 dark:bg-zinc-900/10 backdrop-blur-md rounded-[32px] p-6 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest shadow-sm">
              SEO Hub
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-4 mb-4 text-zinc-950 dark:text-white">Specialized Tech Frameworks</h2>
            <p className="text-zinc-605 dark:text-zinc-400 text-sm sm:text-base font-medium">
              Select an option below to view specific platform details, design processes, and tech integrations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {seoPages.map((page, idx) => (
              <Link
                key={idx}
                href={`/services/${page.slug}`}
                className="p-4.5 rounded-2xl bg-white/60 dark:bg-zinc-950/20 border border-zinc-200 dark:border-zinc-850 hover:border-cyan-400/30 hover:bg-white dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm font-extrabold flex items-center justify-between transition-all group shadow-sm hover:shadow-md cursor-pointer"
              >
                <span className="group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors truncate pr-2">{page.name}</span>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-all group-hover:translate-x-0.5 flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
