"use strict";
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import BubbleMenu, { MenuItem } from "./BubbleMenu";
import dynamic from "next/dynamic";

const SplashCursor = dynamic(() => import("./SplashCursor"), { ssr: false });

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
];

const bubbleMenuItems: MenuItem[] = [
  {
    label: "home",
    href: "/",
    ariaLabel: "Home",
    rotation: -8,
    hoverStyles: { bgColor: "#06b6d4", textColor: "#ffffff" } // Cyan
  },
  {
    label: "about",
    href: "/about",
    ariaLabel: "About",
    rotation: 8,
    hoverStyles: { bgColor: "#8b5cf6", textColor: "#ffffff" } // Violet
  },
  {
    label: "services",
    href: "/services",
    ariaLabel: "Services",
    rotation: 6,
    hoverStyles: { bgColor: "#3b82f6", textColor: "#ffffff" } // Blue
  },
  {
    label: "pricing",
    href: "/pricing",
    ariaLabel: "Pricing",
    rotation: -6,
    hoverStyles: { bgColor: "#10b981", textColor: "#ffffff" } // Emerald
  },
  {
    label: "contact",
    href: "/contact",
    ariaLabel: "Contact",
    rotation: 8,
    hoverStyles: { bgColor: "#ec4899", textColor: "#ffffff" } // Pink
  }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const menuBg = isDark ? "#09090b" : "#ffffff";
  const menuContentColor = isDark ? "#ffffff" : "#09090b";

  // Handle scroll event to add background blur
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when page changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isAdminPage = pathname.startsWith("/admin");
  const isAdminDashboard = pathname.startsWith("/admin") && pathname !== "/admin/login";

  if (isAdminDashboard) {
    return <SplashCursor />;
  }

  const bubbleLogo = (
    <div className="flex items-center space-x-1.5 select-none font-outfit">
      <Image
        src="/images/logo-marks.webp"
        alt="Clay Tech Logo"
        width={32}
        height={32}
        className="object-contain"
      />
      <span className="text-sm font-black tracking-tight text-zinc-900 dark:text-white">
        Clay <span className="text-cyan-600 dark:text-cyan-400">Tech</span>
      </span>
    </div>
  );

  return (
    <>
      <SplashCursor />
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 md:px-8 ${
          isAdminPage ? "block" : "hidden lg:block"
        } ${
          scrolled ? "pt-3" : "pt-5"
        }`}
      >
        <div
          className={`w-full max-w-7xl mx-auto rounded-2xl transition-all duration-300 border backdrop-blur-xl ${
            isAdminPage
              ? scrolled
                ? "bg-zinc-950/75 border-white/10 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)] px-6 py-2.5"
                : "bg-zinc-950/30 border-white/5 px-6 py-4 shadow-sm"
              : scrolled
                ? "bg-white/75 dark:bg-[#030308]/80 border-zinc-200/20 dark:border-white/10 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)] px-6 py-2.5"
                : "bg-white/30 dark:bg-[#030308]/40 border-white/10 dark:border-white/5 px-6 py-4 shadow-sm"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2.5 group">
              <div className="relative flex items-center justify-center overflow-hidden transition-transform duration-300 hover:scale-105">
                <Image
                  src="/images/logo-marks.webp"
                  alt="Clay Tech Logo"
                  width={38}
                  height={38}
                  className="object-contain dark:brightness-110"
                />
              </div>
              <span className={`text-lg font-black font-outfit tracking-tight ${isAdminPage ? "text-white" : "text-zinc-900 dark:text-white"}`}>
                Clay <span className="text-cyan-600 dark:text-cyan-400 group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition-colors">Tech</span>
              </span>
            </Link>

            {/* Admin Header Link or Site Header Links */}
            {isAdminPage ? (
              <div className="flex items-center space-x-3">
                <Link
                  href="/"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white/15 hover:bg-white/25 text-white border border-white/25 transition-all duration-300 hover:scale-[1.02] shadow-sm cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                  <span>Back to Site</span>
                </Link>
              </div>
            ) : (
              <>
                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center space-x-8">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        className={`relative text-xs font-bold uppercase tracking-wider transition-colors hover:text-cyan-600 dark:hover:text-cyan-400 ${
                          isActive ? "text-cyan-600 dark:text-cyan-400" : "text-zinc-650 dark:text-zinc-400"
                        }`}
                      >
                        {link.name}
                        {isActive && (
                          <motion.span
                            layoutId="activeNavIndicator"
                            className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                {/* CTA / Portal buttons */}
                <div className="hidden lg:flex items-center space-x-5">
                  <Link
                    href="/admin"
                    className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    Admin Area
                  </Link>
                  
                  <Link
                    href="/contact"
                    className="inline-flex items-center space-x-2 px-4.5 py-2.5 rounded-xl text-xs font-black bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white transition-all duration-300 shadow-md shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:scale-[1.02]"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {!isAdminPage && (
        <div className="lg:hidden">
          <BubbleMenu
            logo={bubbleLogo}
            items={bubbleMenuItems}
            menuAriaLabel="Toggle navigation"
            menuBg={menuBg}
            menuContentColor={menuContentColor}
            useFixedPosition={true}
            animationEase="back.out(1.5)"
            animationDuration={0.4}
            staggerDelay={0.08}
          />
        </div>
      )}
    </>
  );
}
