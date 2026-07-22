"use strict";
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Code,
  Laptop,
  Search,
  Bot,
  ShieldCheck,
  TrendingUp,
  Settings,
  HeartHandshake,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  Sparkles,
  Layers,
  Check,
  Zap,
  Heart,
  Shapes
} from "lucide-react";
import { mockProjects, mockTestimonials, mockFAQs } from "@/lib/mockData";
import CircularGallery from "@/components/CircularGallery";
import ScrollStack, { ScrollStackItem } from "@/components/ScrollStack";
import Carousel from "@/components/Carousel";
import CurvedInput from "@/components/CurvedInput";
import confetti from "canvas-confetti";
import CardSwap, { Card } from "@/components/CardSwap";
import LogoLoop from "@/components/LogoLoop";
import TextType from "@/components/TextType";
import Strands from "@/components/Strands";

import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTypescript,
  SiTailwindcss,
  SiVercel,
  SiGooglecloud
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { TbBrandOpenai } from "react-icons/tb";

const technologies = [
  "Next.js", "React", "Angular", "Node.js", "Express",
  "MongoDB", "TypeScript", "Tailwind CSS", "AWS",
  "Vercel", "OpenAI", "Google Cloud"
];

const techLogos = [
  {
    node: <SiNextdotjs className="w-9 h-9 sm:w-11 sm:h-11 text-black dark:text-white flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "Next.js"
  },
  {
    node: <SiReact className="w-9 h-9 sm:w-11 sm:h-11 text-sky-500 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "React"
  },
  {
    node: <SiAngular className="w-9 h-9 sm:w-11 sm:h-11 text-red-650 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "Angular"
  },
  {
    node: <SiNodedotjs className="w-9 h-9 sm:w-11 sm:h-11 text-emerald-500 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "Node.js"
  },
  {
    node: <SiExpress className="w-9 h-9 sm:w-11 sm:h-11 text-zinc-700 dark:text-zinc-355 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "Express"
  },
  {
    node: <SiMongodb className="w-9 h-9 sm:w-11 sm:h-11 text-green-600 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "MongoDB"
  },
  {
    node: <SiTypescript className="w-9 h-9 sm:w-11 sm:h-11 text-blue-600 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "TypeScript"
  },
  {
    node: <SiTailwindcss className="w-9 h-9 sm:w-11 sm:h-11 text-cyan-400 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "Tailwind CSS"
  },
  {
    node: <FaAws className="w-9 h-9 sm:w-11 sm:h-11 text-amber-555 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "AWS"
  },
  {
    node: <SiVercel className="w-9 h-9 sm:w-11 sm:h-11 text-black dark:text-white flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "Vercel"
  },
  {
    node: <TbBrandOpenai className="w-9 h-9 sm:w-11 sm:h-11 text-teal-655 dark:text-teal-400 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "OpenAI"
  },
  {
    node: <SiGooglecloud className="w-9 h-9 sm:w-11 sm:h-11 text-blue-500 flex-shrink-0 transition-transform hover:scale-110 duration-200" />,
    title: "Google Cloud"
  }
];

const services = [
  {
    icon: Laptop,
    title: "Web Design",
    description: "Modern, gorgeous UI/UX focused website templates tailored to captivate your audience."
  },
  {
    icon: Code,
    title: "Website Development",
    description: "Lightning-fast business websites built for maximum page speed, stability, and growth."
  },
  {
    icon: Layers,
    title: "Custom Software",
    description: "Tailored CRM, ERP, and internal business dashboards built specifically to optimize operations."
  },
  {
    icon: Bot,
    title: "AI Solutions",
    description: "AI chatbots, workflow automations, OpenAI GPT-4 integrations, and custom AI agents."
  },
  {
    icon: Search,
    title: "SEO Services",
    description: "Technical audit setups, on-page content strategies, local SEO, and keyword position mapping."
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Highly targeted Meta ads, Google ads, conversion tracking, and lead-gen landing campaigns."
  },
  {
    icon: Settings,
    title: "Website Maintenance",
    description: "24/7 uptime monitoring, server security, monthly library updates, and core adjustments."
  }
];

const whyUs = [
  {
    icon: Zap,
    title: "Blazing Performance",
    desc: "Sub-second loads powered by edge caching and optimized bundle chunking on every route.",
    ring: "from-violet-500 to-purple-600",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    desc: "Automated SSL, hardened API layers, and continuous vulnerability scanning as standard.",
    ring: "from-sky-500 to-blue-600",
  },
  {
    icon: Search,
    title: "SEO Engineered",
    desc: "Structured data and semantic markup baked in, not bolted on after launch.",
    ring: "from-teal-400 to-cyan-600",
  },
  {
    icon: Heart,
    title: "Built to Last",
    desc: "99.9% uptime, proactive monitoring, and a team that answers on the first ring.",
    ring: "from-zinc-500 to-zinc-700",
  },
];

const strengthMetrics = [
  { text: "<1s Loads", badge: "Blazing Speed" },
  { text: "100% Secure", badge: "SSL & Firewalls" },
  { text: "SEO Native", badge: "Google Ready" },
  { text: "99.9% Uptime", badge: "Proactive Guard" }
];

// const processSteps = [
//   { step: "01", name: "Discovery", desc: "Understanding goals, business targets, and specifications." },
//   { step: "02", name: "Planning", desc: "Architecture blueprints, database schema design, and timeline." },
//   { step: "03", name: "UI Design", desc: "Interactive wireframes and high-fidelity component layouts." },
//   { step: "04", name: "Development", desc: "Writing clean Next.js/TypeScript code with backend APIs." },
//   { step: "05", name: "Testing", desc: "Uptime runs, responsive tests, security audits, and speed optimization." },
//   { step: "06", name: "Deployment", desc: "Vercel or AWS cloud setup, DNS link, and analytics launch." },
//   { step: "07", name: "Support", desc: "Monthly server monitoring, backup patches, and content updates." }
// ];

const processGalleryItems = [
  { image: "/images/process/discovery.webp", text: "Discovery" },
  { image: "/images/process/planning.webp", text: "Planning" },
  { image: "/images/process/design.webp", text: "UI Design" },
  { image: "/images/process/development.webp", text: "Development" },
  { image: "/images/process/testing.webp", text: "Testing" },
  { image: "/images/process/deployment.webp", text: "Deployment" },
  { image: "/images/process/support.webp", text: "Support" }
];

function useInView(threshold = 0.2): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [portfolioFilter, setPortfolioFilter] = useState("All");
  const [activeProcessIndex, setActiveProcessIndex] = useState(0);
  const [textColor, setTextColor] = useState("#09090b");
  const [sectionRef, sectionInView] = useInView(0.15);
  const [hoveredStrengthIndex, setHoveredStrengthIndex] = useState<number | null>(null);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTextColor(isDark ? "#ffffff" : "#09090b");

    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains("dark");
      setTextColor(isDark ? "#ffffff" : "#09090b");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const categories = ["All", "Web Development", "E-Commerce", "AI Solutions"];

  const filteredProjects = portfolioFilter === "All"
    ? mockProjects
    : mockProjects.filter(p => p.category === portfolioFilter);

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  const handleNewsletterSubmit = async (email: string) => {
    if (!email || !email.includes("@")) {
      setNewsletterError("Please enter a valid email address.");
      return;
    }
    setNewsletterSubmitting(true);
    setNewsletterError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok || data.success) {
        setNewsletterSuccess(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.8 }
        });
      } else {
        setNewsletterError(data.error || "Failed to subscribe. Please try again.");
      }
    } catch (err: any) {
      setNewsletterError("Something went wrong. Please try again later.");
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-80 right-1/4 w-96 h-96 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <section className="relative pt-6 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            <div className="lg:col-span-7 flex flex-col items-start text-left relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-6 shadow-sm">
                  <Shapes className="w-3.5 h-3.5 text-cyan-500" />
                  <span>Every Build, Hand-Shaped</span>
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.08] text-zinc-900 dark:text-white"
              >
                Raw ideas,<br />
                <span className="relative inline-block text-cyan-600 dark:text-cyan-400">
                  <TextType
                    text={["shaped.", "engineered.", "launched.", "scaled."]}
                    as="span"
                    typingSpeed={80}
                    deletingSpeed={40}
                    pauseDuration={2000}
                    showCursor={true}
                    cursorCharacter="|"
                  />
                  <svg className="absolute -bottom-2.5 left-0 w-full h-3 text-cyan-500 dark:text-cyan-400" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg lg:text-xl max-w-2xl mb-8 leading-relaxed"
              >
                Clay Tech takes the raw material of an idea — a sketch, a pitch deck, a half-built MVP —
                and molds it into high-performance websites, AI-powered solutions, and SEO strategies
                that deliver real results.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-4 justify-start"
              >
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="w-full sm:w-auto"
                >
                  <Link
                    href="/services"
                    className="group w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 dark:from-cyan-500 dark:to-cyan-400 text-white shadow-lg shadow-cyan-600/20 dark:shadow-cyan-500/30 hover:shadow-cyan-500/40 transition-all duration-300 relative overflow-hidden"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="w-full sm:w-auto"
                >
                  <Link
                    href="#featured-projects"
                    className="group w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-xl text-base font-bold bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-cyan-500/40 dark:hover:border-cyan-400/40 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-[10px] group-hover:scale-110 transition-transform">
                      ▶
                    </span>
                    <span>View Our Work</span>
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center h-[420px] md:h-[480px] relative mt-10 lg:mt-0">
              <div className="absolute inset-0 bg-radial-gradient opacity-30 dark:opacity-20 pointer-events-none" />

              <div className="absolute w-[340px] h-[340px] md:w-[380px] md:h-[380px] rounded-full border border-dashed border-cyan-500/20 dark:border-cyan-500/10 animate-[spin_50s_linear_infinite]" />
              <div className="absolute w-[260px] h-[260px] md:w-[300px] md:h-[300px] rounded-full border border-zinc-200 dark:border-zinc-800/80 animate-[spin_30s_linear_infinite_reverse]" />

              <div className="absolute top-16 left-1/4 w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-cyan-400 to-cyan-500 opacity-60 dark:opacity-80 animate-float" style={{ animationDelay: "1s" }} />
              <div className="absolute bottom-24 right-1/4 w-5 h-5 rounded-full bg-gradient-to-tr from-violet-500 to-indigo-500 opacity-50 dark:opacity-75 animate-float" style={{ animationDelay: "3s" }} />
              <div className="absolute top-1/2 right-6 w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-blue-400 to-blue-500 opacity-60 dark:opacity-80 animate-float" style={{ animationDelay: "2s" }} />

             
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.82,
                  rotate: -10,
                  borderRadius: "63% 37% 30% 70% / 64% 46% 54% 36%",
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  y: [0, -12, 0],
                  borderRadius: [
                    "63% 37% 30% 70% / 64% 46% 54% 36%",
                    "42% 58% 65% 35% / 45% 45% 55% 55%",
                    "58% 42% 35% 65% / 55% 60% 40% 45%",
                    "63% 37% 30% 70% / 64% 46% 54% 36%",
                  ],
                }}
                transition={{
                  opacity: { duration: 0.9, ease: "easeOut" },
                  scale: { duration: 0.9, ease: "easeOut" },
                  rotate: { duration: 0.9, ease: "easeOut" },
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  borderRadius: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
                }}
                className="relative overflow-hidden w-64 h-64 md:w-72 md:h-72 bg-gradient-to-tr from-cyan-400/20 via-blue-500/10 to-violet-500/30 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-[inset_-10px_-10px_30px_rgba(255,255,255,0.25),_inset_10px_10px_30px_rgba(0,0,0,0.05),_10px_20px_40px_rgba(0,0,0,0.05),_0_0_50px_rgba(6,182,212,0.2)] dark:shadow-[inset_-10px_-10px_30px_rgba(255,255,255,0.05),_inset_10px_10px_30px_rgba(0,0,0,0.2),_10px_20px_40px_rgba(0,0,0,0.3),_0_0_50px_rgba(6,182,212,0.15)] flex items-center justify-center z-10"
              >
                <div className="absolute inset-0 rounded-inherit overflow-hidden pointer-events-none z-0 opacity-60 dark:opacity-75 mix-blend-screen dark:mix-blend-lighten">
                  <Strands
                    colors={["#06B6D4", "#7C3AED", "#3B82F6"]}
                    count={3}
                    speed={0.4}
                    amplitude={1.1}
                    waviness={1.2}
                    thickness={0.8}
                    glow={2.8}
                    taper={4}
                    spread={1.2}
                    intensity={0.7}
                    saturation={1.6}
                    opacity={1}
                    scale={1.4}
                    glass={false}
                  />
                </div>

                <div className="absolute top-[8%] left-[12%] w-[25%] h-[25%] rounded-full bg-white/40 blur-[2px] transform -rotate-45 z-10" />

                <div className="text-center select-none pointer-events-none z-10 flex flex-col items-center justify-center">
                  <Image
                    src="/images/logo-marks.webp"
                    alt="Clay Tech Logo"
                    width={106}
                    height={106}
                    className="object-contain mb-2 dark:brightness-125"
                  />
                  
                </div>
              </motion.div>
 
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.05 }}
                className="absolute top-10 left-[0px] md:left-[10px] bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-md shadow-lg rounded-xl p-3 flex items-center gap-3 z-20 cursor-default"
                style={{
                  animation: "float 6s ease-in-out infinite",
                  animationDelay: "0.5s"
                }}
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                  <Code className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 block leading-none">Web</span>
                  <span className="text-sm font-bold text-zinc-900 dark:text-white leading-tight">Development</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.05 }}
                className="absolute top-1/3 right-[-10px] md:right-[10px] bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-md shadow-lg rounded-xl p-3 flex items-center gap-3 z-20 cursor-default"
                style={{
                  animation: "float 6s ease-in-out infinite",
                  animationDelay: "2s"
                }}
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 block leading-none">AI</span>
                  <span className="text-sm font-bold text-zinc-900 dark:text-white leading-tight">Solutions</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.05 }}
                className="absolute bottom-20 left-[-15px] md:left-[-5px] bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-md shadow-lg rounded-xl p-3 flex items-center gap-3 z-20 cursor-default"
                style={{
                  animation: "float 6s ease-in-out infinite",
                  animationDelay: "3.5s"
                }}
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 block leading-none">SEO &</span>
                  <span className="text-sm font-bold text-zinc-900 dark:text-white leading-tight">Marketing</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                className="absolute bottom-12 right-[0px] md:right-[15px] bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-md shadow-lg rounded-xl p-3 flex items-center gap-3 z-20 cursor-default"
                style={{
                  animation: "float 6s ease-in-out infinite",
                  animationDelay: "1.2s"
                }}
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 block leading-none">Performance</span>
                  <span className="text-sm font-bold text-zinc-900 dark:text-white leading-tight">Optimized</span>
                </div>
              </motion.div>
            </div>

          </div>
        </div>

      </section>

      <div className="border-y border-zinc-200 dark:border-zinc-900 bg-zinc-50/40 dark:bg-zinc-950/40 py-6 overflow-hidden relative">
        <LogoLoop
          logos={techLogos}
          speed={35}
          direction="left"
          logoHeight={44}
          gap={72}
          hoverSpeed={0}
          scaleOnHover={true}
          fadeOut={true}
          ariaLabel="Technology partners"
        />
      </div>

      <section className="py-16 border-t border-zinc-200 dark:border-zinc-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-zinc-900 dark:text-white">What We Do</h2>
            <p className="text-zinc-650 dark:text-zinc-400 text-base sm:text-lg">
              We design, build, and optimize modern software products built using next-generation technology architectures. Scroll down to explore our capabilities.
            </p>
          </div>

          <ScrollStack
            useWindowScroll={true}
            itemDistance={70}
            itemScale={0.035}
            itemStackDistance={35}
            stackPosition="18%"
            scaleEndPosition="10%"
            baseScale={0.85}
            blurAmount={2}
            className="max-w-4xl mx-auto"
          >
            {services.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <ScrollStackItem key={idx}>
                  <div className="glow-card p-8 sm:p-10 rounded-[32px] flex flex-col md:flex-row gap-6 md:gap-10 items-start md:items-center bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-lg">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 flex-shrink-0">
                      <Icon className="w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-zinc-900 dark:text-white text-2xl sm:text-3xl font-extrabold mb-3 tracking-tight">
                        {svc.title}
                      </h3>
                      <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                  </div>
                </ScrollStackItem>
              );
            })}
          </ScrollStack>
        </div>
      </section>
      <section className="py-16 border-t border-zinc-200 dark:border-zinc-900 bg-zinc-50/40 dark:bg-zinc-950/40 relative overflow-hidden">
        <style>{`
          @keyframes wcu-fade-up {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes wcu-pop-in {
            from { opacity: 0; transform: scale(0.55); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes wcu-draw-line {
            from { transform: scaleX(0); opacity: 0; }
            to { transform: scaleX(1); opacity: 1; }
          }
          @keyframes wcu-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
          @keyframes wcu-breathe {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.04); }
          }
          .wcu-fade { opacity: 0; }
          .wcu-fade.is-visible { animation: wcu-fade-up 0.7s ease forwards; }
          .wcu-badge { opacity: 0; }
          .wcu-badge.is-visible { animation: wcu-pop-in 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards; }
          .wcu-line { transform: scaleX(0); transform-origin: left; opacity: 0; }
          .wcu-line.is-visible { animation: wcu-draw-line 0.45s ease forwards; }
          .wcu-float-anim { animation: wcu-float 5s ease-in-out infinite; }
          .wcu-breathe-anim { animation: wcu-breathe 7s ease-in-out infinite; }
        `}</style>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
                Clay Tech
              </span>
              ?
            </h2>
          </div>

          <div className="relative flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-4">
            <div
              className="relative flex-shrink-0"
              style={{ width: "360px", height: "360px" }}
            >
              <div
                className={`hidden md:block absolute rounded-full bg-gradient-to-br from-zinc-200/70 to-zinc-100/40 dark:from-zinc-800/50 dark:to-zinc-900/30 wcu-breathe-anim`}
                style={{ width: "300px", height: "300px", right: "0px", top: "30px" }}
              />
              <div
                className={`absolute rounded-full shadow-xl transition-all duration-500 flex items-center justify-center wcu-fade overflow-hidden border border-white/10 ${sectionInView ? "is-visible" : ""
                  } ${hoveredStrengthIndex !== null
                    ? `bg-gradient-to-br ${whyUs[hoveredStrengthIndex].ring} scale-[1.03] shadow-2xl`
                    : "bg-gradient-to-br from-violet-600 to-purple-800"
                  }`}
                style={{ width: "300px", height: "300px", left: "0px", top: "0px" }}
              >
                <div className="absolute top-[5%] left-[8%] w-[20%] h-[20%] rounded-full bg-white/20 blur-[1px] transform -rotate-45" />

                <AnimatePresence mode="wait">
                  {hoveredStrengthIndex === null ? (
                    <motion.div
                      key="default"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.3 }}
                      className="text-center select-none z-10 flex flex-col items-center p-6"
                    >
                      <span className="text-6xl font-black tracking-wider text-white flex items-center justify-center gap-1 drop-shadow-md">
                        <span>C</span>
                        <span className="text-cyan-300">T</span>
                      </span>
                      <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-white/95 block mt-2 drop-shadow-sm">
                        CLAY TECH
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.1em] text-white/70 block mt-6 font-medium animate-pulse">
                        Hover features to view
                      </span>
                    </motion.div>
                  ) : (
                    (() => {
                      const item = whyUs[hoveredStrengthIndex];
                      const Icon = item.icon;
                      const metric = strengthMetrics[hoveredStrengthIndex];
                      return (
                        <motion.div
                          key={`strength-${hoveredStrengthIndex}`}
                          initial={{ opacity: 0, y: 15, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -15, scale: 0.9 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="text-center select-none z-10 flex flex-col items-center p-6 w-full"
                        >
                          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 border border-white/20 shadow-inner">
                            <Icon className="w-9 h-9 text-white drop-shadow" strokeWidth={2.5} />
                          </div>
                          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/80 block mb-1">
                            {metric.badge}
                          </span>
                          <h4 className="text-white text-3xl font-black tracking-tight drop-shadow">
                            {metric.text}
                          </h4>
                          <span className="text-[10px] text-white/60 block mt-3 max-w-[200px] leading-relaxed">
                            {item.title}
                          </span>
                        </motion.div>
                      );
                    })()
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div
              className={`hidden lg:block wcu-fade ${sectionInView ? "is-visible" : ""}`}
              style={{ width: "220px", marginTop: "30px", animationDelay: "0.15s" }}
            >
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-4">
                We pair enterprise-grade backends with pixel-precise frontends, so every
                release feels fast and looks deliberate.
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Every engagement ships with monitoring, structured SEO, and real support
                behind it.
              </p>
            </div>

            <div className="flex-1 w-full flex flex-col gap-8 md:gap-10">
              {whyUs.map((item, idx) => {
                const Icon = item.icon;
                const isHovered = hoveredStrengthIndex === idx;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 sm:gap-5 cursor-pointer group"
                    onMouseEnter={() => setHoveredStrengthIndex(idx)}
                    onMouseLeave={() => setHoveredStrengthIndex(null)}
                  >
                    <div
                      className={`wcu-badge ${sectionInView ? "is-visible" : ""} flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br ${item.ring} flex items-center justify-center shadow-lg transition-transform duration-300 ${isHovered ? "scale-110 shadow-xl ring-4 ring-cyan-500/20" : "wcu-float-anim"
                        }`}
                      style={{ animationDelay: `${idx * 0.12}s`, animationFillMode: "forwards" }}
                    >
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2} />
                    </div>

                    <div
                      className={`hidden sm:block h-px transition-all duration-300 ${isHovered
                          ? "bg-cyan-500 dark:bg-cyan-400 w-[60px]"
                          : "bg-zinc-300 dark:bg-zinc-700 w-[48px]"
                        } wcu-line ${sectionInView ? "is-visible" : ""
                        }`}
                      style={{ width: isHovered ? "60px" : "48px", animationDelay: `${idx * 0.12 + 0.15}s` }}
                    />

                    <div
                      className={`wcu-fade transition-all duration-300 ${sectionInView ? "is-visible" : ""
                        } ${isHovered ? "translate-x-1" : ""}`}
                      style={{ animationDelay: `${idx * 0.12 + 0.2}s` }}
                    >
                      <h4
                        className={`text-base sm:text-lg font-bold transition-colors duration-300 ${isHovered
                            ? "text-cyan-600 dark:text-cyan-400"
                            : "text-zinc-900 dark:text-white"
                          }`}
                      >
                        {item.title}
                      </h4>
                      <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm mt-1 leading-relaxed max-w-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 border-t border-zinc-200 dark:border-zinc-900 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-zinc-900 dark:text-white">Our Process</h2>
            <p className="text-zinc-650 dark:text-zinc-400 text-base sm:text-lg">
              A systematic software engineering lifecycle ensures high quality project delivery. Scroll or drag to explore each stage.
            </p>
          </div>

          <div className="relative w-full h-[450px] sm:h-[500px] md:h-[600px] mb-12 rounded-3xl overflow-hidden bg-zinc-50/20 dark:bg-zinc-900/10 border border-zinc-200/50 dark:border-zinc-800/30 backdrop-blur-md">
            <CircularGallery
              items={processGalleryItems}
              bend={3}
              textColor={textColor}
              borderRadius={0.06}
              scrollEase={0.03}
              scrollSpeed={1.8}
              fontUrl="https://fonts.googleapis.com/css2?family=Outfit:wght@600&display=swap"
              font="bold 28px Outfit"
              onChangeActiveIndex={setActiveProcessIndex}
            />
          </div>

        </div>
      </section>

      <section id="featured-projects" className="py-16 border-t border-zinc-200 dark:border-zinc-900 bg-zinc-50/40 dark:bg-zinc-950/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[500px]">
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6 text-zinc-900 dark:text-white leading-tight">
                Our Featured <span className="text-gradient-cyan-purple">Projects</span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mb-8 leading-relaxed">
                Explore some of our recently deployed customer portals and client applications. Use the tabs below to filter the showcase.
              </p>

              <div className="flex flex-wrap items-center gap-2 mb-4 w-full">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setPortfolioFilter(cat)}
                    className={`px-4.5 py-2 rounded-lg text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${portfolioFilter === cat
                        ? "bg-cyan-600 text-white shadow-lg shadow-cyan-500/15 dark:bg-cyan-500"
                        : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center items-center w-full relative h-[480px] overflow-visible">
              <div className="relative w-[340px] sm:w-[480px] h-[360px] sm:h-[400px] overflow-visible">
                <CardSwap
                  key={portfolioFilter}
                  width="100%"
                  height="100%"
                  cardDistance={30}
                  verticalDistance={40}
                  delay={4500}
                  pauseOnHover={true}
                  skewAmount={4}
                  easing="elastic"
                >
                  {filteredProjects.map((p) => (
                    <Card
                      key={p.id}
                      className="p-6 sm:p-8 flex flex-col justify-between rounded-2xl shadow-xl select-none"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4 sm:mb-6">
                          <span className="text-[10px] sm:text-xs font-bold text-cyan-600 dark:text-cyan-400 tracking-wider uppercase bg-cyan-500/5 px-2.5 py-1 rounded-md border border-cyan-550/10 dark:border-cyan-500/10">
                            {p.category}
                          </span>
                          <span className="text-[10px] text-zinc-500 font-medium">Timeline: {p.duration}</span>
                        </div>
                        <h3 className="text-zinc-900 dark:text-white text-lg sm:text-2xl font-bold mb-3 sm:mb-4">{p.title}</h3>
                        <p className="text-zinc-650 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 line-clamp-4">{p.problem}</p>

                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {p.technology.map((tech) => (
                            <span key={tech} className="text-[9px] sm:text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded text-zinc-600 dark:text-zinc-400">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-end">
                        <a
                          href={p.livePreviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-xs sm:text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300"
                        >
                          <span>Live Preview</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </Card>
                  ))}
                </CardSwap>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-zinc-200 dark:border-zinc-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-zinc-900 dark:text-white">Client Feedback</h2>
            <p className="text-zinc-650 dark:text-zinc-400 text-base sm:text-lg">
              Read reviews direct from company stakeholders who scaled their channels with us. Drag or swipe to navigate.
            </p>
          </div>

          <div className="flex justify-center items-center relative min-h-[380px] w-full max-w-3xl mx-auto">
            <Carousel
              items={mockTestimonials as any}
              autoplay={true}
              autoplayDelay={4000}
              pauseOnHover={true}
              loop={true}
              round={false}
            />
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-zinc-200 dark:border-zinc-900 bg-zinc-50/40 dark:bg-zinc-950/40 relative overflow-hidden">
        {/* Ambient Background Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-r from-cyan-500/5 to-purple-500/5 blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/20 text-xs font-extrabold text-cyan-600 dark:text-cyan-400 mb-4 tracking-wider uppercase">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>GOT QUESTIONS?</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-zinc-900 dark:text-white">
              Frequently Asked <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
              Everything you need to know about working with Clay Tech. Have another question? Reach out anytime!
            </p>
          </div>

          <div className="space-y-4">
            {mockFAQs.map((faq, idx) => {
              const isOpen = activeFaq === faq.id;
              const indexNum = String(idx + 1).padStart(2, "0");

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-white dark:bg-zinc-900/90 border-cyan-500/40 dark:border-cyan-400/40 shadow-xl shadow-cyan-500/5"
                      : "bg-white/70 dark:bg-zinc-900/50 border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                  >
                    <div className="flex items-center space-x-4 pr-4">
                      <span className={`font-mono text-xs font-bold transition-colors ${
                        isOpen ? "text-cyan-600 dark:text-cyan-400" : "text-zinc-400 dark:text-zinc-600"
                      }`}>
                        {indexNum}
                      </span>
                      <span className={`font-bold text-base sm:text-lg transition-colors ${
                        isOpen ? "text-cyan-600 dark:text-cyan-400" : "text-zinc-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400"
                      }`}>
                        {faq.question}
                      </span>
                    </div>

                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-cyan-500 text-white rotate-180 shadow-md shadow-cyan-500/30"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 group-hover:bg-cyan-500/10 group-hover:text-cyan-500"
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                      >
                        <div className="px-6 pb-6 pt-2 text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed border-t border-zinc-100 dark:border-zinc-800/60 mt-1">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      <section className="py-16 relative overflow-hidden border-t border-zinc-200 dark:border-zinc-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="glow-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950">
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

            <h2 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white mb-4">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Let&apos;s grow your business together. Enter your email below to get started or receive a custom questionnaire.
            </p>

            {newsletterSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-605 dark:text-cyan-400 font-semibold"
              >
                <p className="text-base mb-1">🎉 Thank you for subscribing!</p>
                <p className="text-xs opacity-80">We&apos;ve added you to our newsletter list successfully.</p>
              </motion.div>
            ) : (
              <div className="max-w-md mx-auto flex flex-col items-center w-full">
                <CurvedInput
                  placeholder="Enter your email to get started..."
                  buttonText={newsletterSubmitting ? "Sending..." : "Get Started"}
                  theme={textColor === "#ffffff" ? "dark" : "light"}
                  width={450}
                  bend={-18}
                  height={62}
                  onSubmit={handleNewsletterSubmit}
                  type="email"
                />
                {newsletterError && (
                  <p className="text-red-500 text-xs mt-3 font-medium">{newsletterError}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
