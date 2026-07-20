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
  Check
} from "lucide-react";

const servicesList = [
  {
    icon: Palette,
    title: "Website Design",
    features: ["Professional UI Design", "Landing Pages", "Business Websites", "Responsive Design", "Wireframes", "Prototypes"],
    desc: "Crafting beautiful UI/UX designs focused on establishing immediate brand credibility and engaging visitors.",
    color: "from-cyan-500/15 to-blue-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20"
  },
  {
    icon: Code2,
    title: "Web Development",
    features: ["Next.js & React Apps", "Angular & Vue Sites", "Node.js & Express API", "MongoDB & Databases", "REST APIs", "CMS Integration"],
    desc: "Writing secure, standard codebase templates with Next.js or React for maximum speed and scale.",
    color: "from-blue-500/15 to-indigo-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
  },
  {
    icon: Search,
    title: "SEO Solutions",
    features: ["Technical SEO Audits", "Keyword Research", "Content Optimization", "Core Web Vitals Tuning", "Google Search Console", "Schema & Metadata", "Local SEO"],
    desc: "Scaling your search engine ranks naturally through core semantic structuring and speed optimizations.",
    color: "from-indigo-500/15 to-violet-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20"
  },
  {
    icon: Cpu,
    title: "AI Solutions",
    features: ["AI Chatbots", "OpenAI GPT Integration", "Customer Support Bots", "Workflow Automation", "AI Agents", "Knowledge Base Systems"],
    desc: "Integrating intelligent GPT agents and bots to automate chat inquiries and operations.",
    color: "from-violet-500/15 to-fuchsia-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20"
  },
  {
    icon: Layers,
    title: "SaaS Development",
    features: ["CRM & Custom ERPs", "HRMS & Project Boards", "Inventory Software", "Admin Panels & Auth", "Secure Database Grids"],
    desc: "Custom operational software modules designed to run business platforms securely on cloud infrastructure.",
    color: "from-fuchsia-500/15 to-pink-500/10 text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-500/20"
  },
  {
    icon: Smartphone,
    title: "Mobile Optimization",
    features: ["Responsive UI Grids", "Progressive Web Apps (PWA)", "Cross-browser Support", "Fast Mobile Touch Latency"],
    desc: "Engineering layouts that display flawlessly across all phone, tablet, and desktop viewports.",
    color: "from-pink-500/15 to-rose-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20"
  },
  {
    icon: Shield,
    title: "Maintenance & Support",
    features: ["Uptime Monitoring", "Cloud Backups", "Security Patches", "Bug Fixes", "Speed Optimization", "Content Updates"],
    desc: "Monthly servicing to keep your site updated, fully operational, and safe from unexpected bugs.",
    color: "from-rose-500/15 to-cyan-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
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
    <div className="relative py-12 md:py-16 overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      {/* Background Orbs */}
      <div className="absolute top-40 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-40 right-1/4 w-[500px] h-[500px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Innovating Your Business</span>
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight text-zinc-900 dark:text-white"
          >
            Our Technology <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-zinc-650 dark:text-zinc-400 text-base sm:text-lg leading-relaxed"
          >
            Clay Tech provides cutting-edge digital development and marketing services configured to deliver maximum performance, scalability, and conversion.
          </motion.p>
        </div>

        {/* Services Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-28">
          {servicesList.map((svc, idx) => {
            const Icon = svc.icon;
            // The 7th service spans columns on large screens
            const isLast = idx === servicesList.length - 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className={`group flex flex-col justify-between rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/10 backdrop-blur-md hover:bg-white dark:hover:bg-zinc-900/40 p-6.5 sm:p-8 hover:shadow-xl hover:border-cyan-500/20 dark:hover:border-cyan-500/20 transition-all duration-300 ${
                  isLast ? "lg:col-span-3 lg:max-w-2xl lg:mx-auto lg:w-full" : ""
                }`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 bg-gradient-to-tr ${svc.color} group-hover:scale-105 transition-transform duration-300`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {svc.title}
                  </h2>
                  <p className="text-zinc-650 dark:text-zinc-400 text-sm leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                  
                  {/* Features Bullet List */}
                  <ul className="space-y-2.5 mb-8 border-t border-zinc-200/60 dark:border-zinc-850 pt-6">
                    {svc.features.slice(0, 4).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-2.5 text-zinc-650 dark:text-zinc-300 text-xs sm:text-sm font-medium">
                        <Check className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 group/link"
                >
                  <span>Request Details</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Target Industries Grid */}
        <div className="py-16 border-t border-zinc-200 dark:border-zinc-900 mb-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold mb-4 text-zinc-900 dark:text-white">Industries We Serve</h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
              Customized software interfaces configured for specialized business verticals and user expectations.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, y: -2 }}
                className="p-4 rounded-xl bg-white/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80 hover:border-cyan-500/20 hover:bg-white dark:hover:bg-zinc-900 text-center text-zinc-700 dark:text-zinc-300 font-bold text-xs sm:text-sm transition-all cursor-default shadow-sm hover:shadow-md"
              >
                {ind}
              </motion.div>
            ))}
          </div>
        </div>

        {/* SEO Landing Pages (16 Pages Catalog) */}
        <div className="py-16 border-t border-zinc-200 dark:border-zinc-900 bg-zinc-50/30 dark:bg-zinc-950/20 rounded-[32px] p-8 border border-zinc-200 dark:border-zinc-900">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
              SEO Hub
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold mt-4 mb-4 text-zinc-900 dark:text-white">Specialized Services</h2>
            <p className="text-zinc-605 dark:text-zinc-400 text-sm sm:text-base">
              Select an option below to view specific platform details, design processes, and tech integrations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {seoPages.map((page, idx) => (
              <Link
                key={idx}
                href={`/services/${page.slug}`}
                className="p-4 rounded-xl bg-white/60 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80 hover:border-cyan-400/30 hover:bg-white dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm font-semibold flex items-center justify-between transition-all group shadow-sm hover:shadow-md"
              >
                <span className="group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">{page.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
