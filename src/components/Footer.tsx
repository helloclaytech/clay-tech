"use strict";
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MessageCircle, Instagram, Sparkles } from "lucide-react";

export default function Footer() {
  const [cursorEnabled, setCursorEnabled] = useState(true);

  // Initialize preference from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("claytech_splash_cursor");
    if (saved !== null) {
      setCursorEnabled(saved === "true");
    } else {
      const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      setCursorEnabled(!isTouch);
    }
  }, []);

  const toggleCursor = () => {
    const newValue = !cursorEnabled;
    setCursorEnabled(newValue);
    localStorage.setItem("claytech_splash_cursor", String(newValue));
    
    // Dispatch custom event to let SplashCursor component know
    const event = new CustomEvent("toggle-splash-cursor", {
      detail: { enabled: newValue },
    });
    window.dispatchEvent(event);
  };

  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900 pt-16 pb-8 relative overflow-hidden transition-colors duration-300">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center mb-4 group w-fit">
              <Image
                src="/images/logo-with-text.webp"
                alt="Clay Tech Logo"
                width={80}
                height={80}
                className="object-contain"
              />
            </Link>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm max-w-sm mb-6 leading-relaxed">
              Clay Tech helps startups, SMEs, and enterprises build high-performance websites, scalable applications, AI-powered solutions, and digital marketing strategies.
            </p>
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <a
                href="https://wa.me/+917395884405"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-green-500 hover:border-green-500/30 transition-all duration-300"
                title="WhatsApp Contact"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="mailto:helloclaytech@gmail.com"
                className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300"
                title="Email Us"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/clay_.tech?igsh=c3pxaGhhejlqcW9y&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-pink-500 dark:hover:text-pink-400 hover:border-pink-500/30 transition-all duration-300"
                title="Instagram Profile"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-zinc-900 dark:text-white text-sm font-semibold tracking-wider uppercase mb-4">Services</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/services/nextjs-development-company" className="text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">
                  Next.js Development
                </Link>
              </li>
              <li>
                <Link href="/services/ai-chatbot-development" className="text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">
                  AI Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/saas-development-company" className="text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">
                  SaaS Software
                </Link>
              </li>
              <li>
                <Link href="/services/seo-services" className="text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">
                  SEO Optimization
                </Link>
              </li>
              <li>
                <Link href="/services/website-maintenance-services" className="text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">
                  Maintenance & Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-zinc-900 dark:text-white text-sm font-semibold tracking-wider uppercase mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about" className="text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">
                  Pricing Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Controls & Site Info */}
          <div>
            <h4 className="text-zinc-900 dark:text-white text-sm font-semibold tracking-wider uppercase mb-4">Settings</h4>
            <ul className="space-y-4">
              <li>
                <button
                  onClick={toggleCursor}
                  className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                    cursorEnabled
                      ? "bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-100 dark:hover:bg-cyan-500/20"
                      : "bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{cursorEnabled ? "Interactive Cursor ON" : "Interactive Cursor OFF"}</span>
                </button>
              </li>
              <li className="text-xs text-zinc-500">
                Official Domain:<br />
                <a href="https://claytech.site" className="text-cyan-600 dark:text-cyan-400/80 hover:text-cyan-500">
                  claytech.site
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-zinc-200 dark:border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-xs">
            © {new Date().getFullYear()} Clay Tech. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-zinc-500">
            <Link href="/about" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Terms of Service</Link>
            <Link href="/admin" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Private Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
