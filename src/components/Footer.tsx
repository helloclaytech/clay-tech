"use strict";
"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { Mail, Instagram, MousePointer2, Zap, ArrowUpRight } from "lucide-react";
import "./Footer.css";

// Hyperspeed is WebGL/three.js — must stay client-only and out of the SSR bundle.
const Hyperspeed = dynamic(() => import("./Hyperspeed"), { ssr: false });

// Brand-tuned light trails: cyan + violet streaking through a near-black void —
// a literal read of "high-performance" rather than a decorative effect.
const HYPERSPEED_OPTIONS = {
  distortion: "turbulentDistortion",
  length: 400,
  roadWidth: 10,
  islandWidth: 2,
  lanesPerRoad: 3,
  fov: 95,
  fovSpeedUp: 140,
  speedUp: 2,
  carLightsFade: 0.4,
  totalSideLightSticks: 20,
  lightPairsPerRoadWay: 40,
  colors: {
    roadColor: 0x0a0a12,
    islandColor: 0x0d0d18,
    background: 0x030308,
    shoulderLines: 0x22d3ee,
    brokenLines: 0x22d3ee,
    leftCars: [0x9f7aea, 0x7c5cd6, 0xb794f4],
    rightCars: [0x22d3ee, 0x0891b2, 0x67e8f9],
    sticks: 0x22d3ee,
  },
};

const SERVICES = [
  { href: "/services/nextjs-development-company", label: "Next.js Development" },
  { href: "/services/ai-chatbot-development", label: "AI Solutions" },
  { href: "/services/saas-development-company", label: "SaaS Software" },
  { href: "/services/seo-services", label: "SEO Optimization" },
  { href: "/services/website-maintenance-services", label: "Maintenance & Support" },
];

const COMPANY = [
  { href: "/about", label: "About Us" },
  { href: "/pricing", label: "Pricing Plans" },
  { href: "/contact", label: "Terms of Service" },
];

export default function Footer() {
  const footerRef = useRef(null);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [renderHyperspeed, setRenderHyperspeed] = useState(false);

  // Site-wide interactive cursor preference (unchanged from before)
  useEffect(() => {
    const saved = localStorage.getItem("claytech_splash_cursor");
    if (saved !== null) {
      setCursorEnabled(saved === "true");
    } else {
      const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      setCursorEnabled(!isTouch);
    }
  }, []);

  // Footer motion preference — defaults off for touch devices and reduced-motion users
  useEffect(() => {
    const saved = localStorage.getItem("claytech_footer_motion");
    if (saved !== null) {
      setMotionEnabled(saved === "true");
      return;
    }
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setMotionEnabled(!prefersReduced && !isTouch);
  }, []);

  // Only spin up the WebGL scene once the footer is actually scrolled into view
  useEffect(() => {
    if (!motionEnabled) {
      setRenderHyperspeed(false);
      return;
    }
    const node = footerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setRenderHyperspeed(true);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [motionEnabled]);

  const toggleCursor = () => {
    const next = !cursorEnabled;
    setCursorEnabled(next);
    localStorage.setItem("claytech_splash_cursor", String(next));
    window.dispatchEvent(new CustomEvent("toggle-splash-cursor", { detail: { enabled: next } }));
  };

  const toggleMotion = () => {
    const next = !motionEnabled;
    setMotionEnabled(next);
    localStorage.setItem("claytech_footer_motion", String(next));
    if (!next) setRenderHyperspeed(false);
  };

  const sceneRunning = motionEnabled && renderHyperspeed;

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#030308] pt-24 pb-8 border-t border-white/5"
    >
      {/* Hyperspeed background layer */}
      <div className="absolute inset-0">
        {sceneRunning && (
          <div className="absolute inset-0 z-[1]" aria-hidden="true">
            <Hyperspeed effectOptions={HYPERSPEED_OPTIONS} />
          </div>
        )}
        {/* Vignette + gradient so the light trails never fight with the copy */}
        <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(3,3,8,0.4)_50%,rgba(3,3,8,0.95)_90%)] pointer-events-none" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-[#030308]/75 to-[#030308] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center mb-5 group w-fit">
              <Image
                src="/images/logo-with-text.webp"
                alt="Clay Tech Logo"
                width={80}
                height={80}
                className="object-contain"
              />
            </Link>
            <p className="text-zinc-400 text-sm max-w-sm mb-6 leading-relaxed">
              Clay Tech helps startups, SMEs, and enterprises build high-performance
              websites, scalable applications, AI-powered solutions, and digital
              marketing strategies.
            </p>

            <Link
              href="/contact"
              className="ct-footer-mono inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors mb-7 group"
            >
              Start a project
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <div className="flex items-center space-x-3">
              <a
                href="mailto:contact.claytech@gmail.com"
                className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-white/[0.06] transition-all duration-300"
                title="Email Us"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/clay_.tech?igsh=c3pxaGhhejlqcW9y&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-pink-400 hover:border-pink-400/30 hover:bg-white/[0.06] transition-all duration-300"
                title="Instagram Profile"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <FooterColumn heading="~/services" links={SERVICES} />

          {/* Company */}
          <FooterColumn heading="~/company" links={COMPANY} />

          {/* Display settings */}
          <div>
            <h4 className="ct-footer-mono text-cyan-400/80 text-xs tracking-wider mb-4">
              ~/display
            </h4>
            <ul className="space-y-3">
              <li>
                <ToggleButton active={cursorEnabled} onClick={toggleCursor} icon={MousePointer2}>
                  Interactive cursor
                </ToggleButton>
              </li>
              <li>
                <ToggleButton active={motionEnabled} onClick={toggleMotion} icon={Zap}>
                  Light-trail motion
                </ToggleButton>
              </li>
            </ul>
          </div>
        </div>

        {/* Status bar */}
        <div className="border-t border-white/5 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 ct-footer-mono text-[11px] tracking-wider text-zinc-500">
            <span
              className={`w-1.5 h-1.5 rounded-full bg-cyan-400 ${
                sceneRunning ? "animate-pulse" : ""
              }`}
            />
            <span>© {new Date().getFullYear()} CLAY TECH — ALL SYSTEMS OPERATIONAL</span>
          </div>
          <div className="flex space-x-6 ct-footer-mono text-[11px] tracking-wider text-zinc-500">
            <Link href="/about" className="hover:text-cyan-400 transition-colors">
              PRIVACY
            </Link>
            <Link href="/contact" className="hover:text-cyan-400 transition-colors">
              TERMS
            </Link>
            <Link href="/admin" className="hover:text-cyan-400 transition-colors">
              ADMIN
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface LinkItem {
  href: string;
  label: string;
}

interface FooterColumnProps {
  heading: string;
  links: LinkItem[];
}

function FooterColumn({ heading, links }: FooterColumnProps) {
  return (
    <div>
      <h4 className="ct-footer-mono text-cyan-400/80 text-xs tracking-wider mb-4">{heading}</h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className="text-zinc-400 hover:text-cyan-300 text-sm transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ToggleButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<any>;
  children: React.ReactNode;
}

function ToggleButton({ active, onClick, icon: Icon, children }: ToggleButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
        active
          ? "bg-cyan-500/10 border-cyan-500/25 text-cyan-300 hover:bg-cyan-500/15"
          : "bg-white/[0.03] border-white/10 text-zinc-500 hover:text-zinc-300"
      }`}
    >
      <Icon className="w-3.5 h-3.5" />
      <span>
        {children} {active ? "ON" : "OFF"}
      </span>
    </button>
  );
}
