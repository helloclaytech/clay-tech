"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Compass,
  Eye,
  ShieldCheck,
  Award,
  Users,
  Flame,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

const values = [
  { icon: Flame, name: "Innovation", desc: "Always pushing the boundaries of what is possible with modern technology." },
  { icon: Eye, name: "Transparency", desc: "Clear, upfront expectations and communication with client stakeholders." },
  { icon: Award, name: "Quality", desc: "Refining code and styling interfaces until they are perfect and reliable." },
  { icon: Briefcase, name: "Growth", desc: "Driving traffic and software optimization to expand your business channels." },
  { icon: ShieldCheck, name: "Trust", desc: "Safeguarding client data assets and respecting deadlines." },
  { icon: Users, name: "Long-term Partnerships", desc: "We support clients through launches and monthly performance iterations." },
];

const stats = [
  { value: "120+", label: "Projects shipped" },
  { value: "<1s", label: "Avg. page load" },
  { value: "94%", label: "Client retention" },
];

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

export default function About() {
  const [mounted, setMounted] = useState(false);
  const [storyRef, storyVisible] = useInView(0.15);
  const [valuesRef, valuesVisible] = useInView(0.1);
  const [ctaRef, ctaVisible] = useInView(0.3);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const radii = [
    "42% 58% 65% 35% / 45% 45% 55% 55%",
    "58% 42% 35% 65% / 55% 60% 40% 45%",
    "35% 65% 55% 45% / 60% 35% 65% 40%",
  ];

  return (
    <div className="relative overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300 min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap');

        .clay-page-title, .clay-page-h {
          font-family: 'Space Grotesk', sans-serif;
        }
        .clay-mono {
          font-family: 'JetBrains Mono', monospace;
          letter-spacing: 0.12em;
        }
        .clay-grain {
          position: absolute;
          inset: 0;
          opacity: 0.03;
          pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          z-index: 0;
        }
        .dark .clay-grain {
          opacity: 0.06;
        }

        @keyframes clay-morph {
          0%, 100% { border-radius: 42% 58% 65% 35% / 45% 45% 55% 55%; }
          34% { border-radius: 60% 40% 30% 70% / 50% 60% 40% 50%; }
          67% { border-radius: 35% 65% 55% 45% / 60% 35% 65% 40%; }
        }
        @keyframes clay-drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-14px, 10px) scale(1.05); }
        }
        @keyframes clay-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes clay-pulse {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.08); }
        }

        /* Recolored blobs with official brand cyan & purple/violet gradients */
        .clay-blob {
          position: absolute;
          background: radial-gradient(circle at 32% 30%, #06b6d4 0%, #7c3aed 65%, transparent 100%);
          filter: blur(8px);
          animation: clay-morph 11s ease-in-out infinite, clay-drift 13s ease-in-out infinite;
          z-index: 0;
        }
        .clay-blob-hero {
          width: 420px;
          height: 420px;
          top: -80px;
          right: -60px;
          opacity: 0.15;
        }
        .dark .clay-blob-hero {
          opacity: 0.35;
        }
        .clay-blob-story {
          width: 320px;
          height: 320px;
          top: 10%;
          right: 8%;
          opacity: 0.1;
        }
        .dark .clay-blob-story {
          opacity: 0.25;
        }
        .clay-blob-cta {
          width: 380px;
          height: 380px;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -55%);
          animation: clay-morph 11s ease-in-out infinite, clay-pulse 6s ease-in-out infinite;
          opacity: 0.12;
        }
        .dark .clay-blob-cta {
          opacity: 0.3;
        }

        .clay-reveal { opacity: 0; transition: opacity 0.8s ease, transform 0.8s ease; transform: translateY(22px); }
        .clay-reveal.is-in { opacity: 1; transform: translateY(0); }
        .clay-pop { opacity: 0; transition: opacity 0.55s cubic-bezier(0.34,1.56,0.64,1), transform 0.55s cubic-bezier(0.34,1.56,0.64,1); transform: scale(0.85); }
        .clay-pop.is-in { opacity: 1; transform: scale(1); }

        .clay-marquee-track {
          display: flex;
          width: max-content;
          animation: clay-marquee 22s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .clay-blob, .clay-marquee-track { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div className="clay-grain" />

      {/* HERO */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="clay-blob clay-blob-hero" aria-hidden="true" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className={`clay-mono clay-reveal ${mounted ? "is-in" : ""} text-xs uppercase text-cyan-600 dark:text-cyan-400 mb-6 font-bold`}>
            Digital Craft Studio — Est. India
          </div>
          <h1
            className={`clay-page-title clay-reveal ${mounted ? "is-in" : ""} text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-8 text-zinc-900 dark:text-white`}
            style={{ transitionDelay: "0.08s" }}
          >
            Shaped by code.
            <br />
            <span className="text-zinc-550 dark:text-zinc-400">Grounded in craft.</span>
          </h1>
          <p
            className={`clay-reveal ${mounted ? "is-in" : ""} text-base sm:text-lg leading-relaxed max-w-2xl mb-14 text-zinc-600 dark:text-zinc-400`}
            style={{ transitionDelay: "0.18s" }}
          >
            Clay Tech helps businesses build a powerful digital presence — through
            design that has a point of view, engineering that holds up under load,
            and marketing that actually moves numbers.
          </p>
          <div
            className={`clay-reveal ${mounted ? "is-in" : ""} flex flex-wrap gap-10 sm:gap-16`}
            style={{ transitionDelay: "0.3s" }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="clay-page-title text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
                  {s.value}
                </div>
                <div className="clay-mono text-[10px] uppercase mt-1 text-zinc-500 dark:text-zinc-500 font-bold">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="relative border-y overflow-hidden py-4 border-zinc-200/80 dark:border-zinc-900">
        <div className="clay-marquee-track clay-mono text-xs uppercase text-zinc-500 dark:text-zinc-500 font-bold">
          {[...Array(2)].map((_, rep) => (
            <React.Fragment key={rep}>
              {["Design", "Engineer", "Optimize", "Scale", "Support"].map((w, index) => (
                <span key={w + rep + index} className="mx-6 flex items-center gap-6">
                  {w} <span className="text-cyan-600 dark:text-cyan-500">●</span>
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* STORY + MISSION/VISION */}
      <section ref={storyRef} className="relative px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="clay-blob clay-blob-story" aria-hidden="true" />
        <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <div className={`clay-reveal ${storyVisible ? "is-in" : ""} space-y-6`}>
            <div className="clay-mono text-xs uppercase text-cyan-600 dark:text-cyan-400 font-bold">
              Our Story
            </div>
            <h2 className="clay-page-h text-2xl sm:text-4xl font-bold text-zinc-900 dark:text-white leading-tight">
              From raw idea to reliable product.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Clay Tech was established to bridge the gap between static design
              templates and complex web requirements. We recognized that businesses
              in modern industries need websites that load instantly, adapt
              beautifully to mobile screens, rank naturally on search index layouts,
              and scale safely as traffic increases.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-650 dark:text-zinc-400">
              Whether you are a startup launching your very first website or an
              established company looking to optimize and scale operational
              portals, we create digital solutions that deliver real, measurable
              business value.
            </p>
          </div>

          <div
            className={`clay-reveal ${storyVisible ? "is-in" : ""} relative p-8 space-y-8 rounded-[38px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/10 backdrop-blur-md`}
            style={{ transitionDelay: "0.15s" }}
          >
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 hover:scale-105 transition-transform"
                style={{ borderRadius: radii[0] }}
              >
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h3 className="clay-page-h font-bold text-lg mb-1 text-zinc-900 dark:text-white">Our Mission</h3>
                <p className="text-sm leading-relaxed text-zinc-605 dark:text-zinc-450">
                  Empower businesses worldwide by creating high-performance,
                  design-rich technology products.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 hover:scale-105 transition-transform"
                style={{ borderRadius: radii[1] }}
              >
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h3 className="clay-page-h font-bold text-lg mb-1 text-zinc-900 dark:text-white">Our Vision</h3>
                <p className="text-sm leading-relaxed text-zinc-605 dark:text-zinc-450">
                  Become one of India&apos;s most trusted and reliable digital
                  technology agencies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section ref={valuesRef} className="relative px-4 sm:px-6 lg:px-8 py-16 md:py-20 border-t border-zinc-200/85 dark:border-zinc-900">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className={`clay-mono text-xs uppercase mb-4 clay-reveal ${valuesVisible ? "is-in" : ""} text-cyan-600 dark:text-cyan-400 font-bold`}>
              Principles
            </div>
            <h2 className={`clay-page-h text-2xl sm:text-4xl font-bold mb-4 clay-reveal ${valuesVisible ? "is-in" : ""} text-zinc-900 dark:text-white`} style={{ transitionDelay: "0.08s" }}>
              What we build on
            </h2>
            <p className={`text-sm sm:text-base clay-reveal ${valuesVisible ? "is-in" : ""} text-zinc-600 dark:text-zinc-400`} style={{ transitionDelay: "0.14s" }}>
              The foundational principles driving our daily operations and client deliveries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.name}
                  className={`clay-pop ${valuesVisible ? "is-in" : ""} p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/10 hover:border-cyan-500/20 dark:hover:border-cyan-500/20 hover:shadow-lg transition-all duration-300`}
                  style={{ transitionDelay: `${idx * 0.08}s` }}
                >
                  <div
                    className="w-11 h-11 flex items-center justify-center mb-4 bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 hover:scale-105 transition-transform"
                    style={{ borderRadius: radii[idx % 3] }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="clay-page-h font-bold text-base mb-2 text-zinc-900 dark:text-white">{val.name}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-500 dark:text-zinc-450">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-24 text-center border-t border-zinc-200/85 dark:border-zinc-900">
        <div className="clay-blob clay-blob-cta" aria-hidden="true" />
        <div className={`relative z-10 max-w-xl mx-auto clay-reveal ${ctaVisible ? "is-in" : ""}`}>
          <h2 className="clay-page-h text-3xl sm:text-5xl font-bold mb-6 leading-tight text-zinc-900 dark:text-white">
            Let&apos;s shape something together.
          </h2>
          <p className="text-sm sm:text-base mb-10 text-zinc-600 dark:text-zinc-400">
            Tell us what you&apos;re building — we&apos;ll bring the structure.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm bg-cyan-600 dark:bg-cyan-500 hover:bg-cyan-500 dark:hover:bg-cyan-400 text-white shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}