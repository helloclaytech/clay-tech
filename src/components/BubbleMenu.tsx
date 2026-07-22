"use client";

import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkles, Send, Compass } from "lucide-react";

import "./BubbleMenu.css";

export interface MenuItem {
  label: string;
  href: string;
  ariaLabel?: string;
  rotation?: number;
  hoverStyles?: {
    bgColor?: string;
    textColor?: string;
  };
}

const DEFAULT_ITEMS: MenuItem[] = [
  { label: "home", href: "/", ariaLabel: "Home" },
  { label: "about", href: "/about", ariaLabel: "About" },
  { label: "services", href: "/services", ariaLabel: "Services" },
  { label: "pricing", href: "/pricing", ariaLabel: "Pricing" },
  { label: "contact", href: "/contact", ariaLabel: "Contact" }
];

export interface BubbleMenuProps {
  logo: React.ReactNode;
  onMenuClick?: (open: boolean) => void;
  className?: string;
  style?: React.CSSProperties;
  menuAriaLabel?: string;
  menuBg?: string;
  menuContentColor?: string;
  useFixedPosition?: boolean;
  items?: MenuItem[];
  animationEase?: string;
  animationDuration?: number;
  staggerDelay?: number;
}

export default function BubbleMenu({
  logo,
  onMenuClick,
  className,
  style,
  menuAriaLabel = "Toggle navigation",
  useFixedPosition = true,
  items,
  animationEase = "power3.out",
  animationDuration = 0.4,
  staggerDelay = 0.06
}: BubbleMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const pathname = usePathname();

  const overlayRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const footerRef = useRef<HTMLDivElement>(null);

  const menuItems = items?.length ? items : DEFAULT_ITEMS;
  const containerClassName = [
    "bubble-menu-header",
    useFixedPosition ? "fixed" : "absolute",
    className
  ]
    .filter(Boolean)
    .join(" ");

  const handleToggle = () => {
    const nextState = !isMenuOpen;
    if (nextState) setShowOverlay(true);
    setIsMenuOpen(nextState);
    onMenuClick?.(nextState);
  };

  useEffect(() => {
    const overlay = overlayRef.current;
    const itemsEls = itemsRef.current.filter((el): el is HTMLLIElement => !!el);
    const footerEl = footerRef.current;

    if (!overlay) return;

    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      gsap.killTweensOf([overlay, ...itemsEls, footerEl]);

      gsap.set(overlay, { display: "flex", opacity: 0, scale: 0.98 });
      gsap.set(itemsEls, { y: 24, opacity: 0 });
      if (footerEl) gsap.set(footerEl, { y: 20, opacity: 0 });

      gsap.to(overlay, {
        opacity: 1,
        scale: 1,
        duration: animationDuration,
        ease: animationEase
      });

      gsap.to(itemsEls, {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: staggerDelay,
        ease: "power3.out",
        delay: 0.08
      });

      if (footerEl) {
        gsap.to(footerEl, {
          y: 0,
          opacity: 1,
          duration: 0.35,
          ease: "power3.out",
          delay: 0.22
        });
      }
    } else if (showOverlay) {
      document.body.style.overflow = "";
      gsap.killTweensOf([overlay, ...itemsEls, footerEl]);

      gsap.to([...itemsEls, footerEl].filter(Boolean), {
        y: -12,
        opacity: 0,
        duration: 0.18,
        ease: "power2.in"
      });

      gsap.to(overlay, {
        opacity: 0,
        scale: 0.98,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(overlay, { display: "none" });
          setShowOverlay(false);
        }
      });
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, showOverlay, animationEase, animationDuration, staggerDelay]);

  // Close menu when user navigates
  const handleLinkClick = () => {
    setIsMenuOpen(false);
    onMenuClick?.(false);
  };

  return (
    <>
      {/* Persistent Mobile Header Bar (z-index: 101 above overlay) */}
      <header className={containerClassName} style={style}>
        <div className="menu-header-inner">
          <div className="logo-bubble-wrap" onClick={handleLinkClick}>
            {typeof logo === "string" ? (
              <img src={logo} alt="Logo" className="bubble-logo" />
            ) : (
              logo
            )}
          </div>

          <button
            type="button"
            className={`toggle-bubble-btn ${isMenuOpen ? "open" : ""}`}
            onClick={handleToggle}
            aria-label={menuAriaLabel}
            aria-expanded={isMenuOpen}
          >
            <svg
              className="hamburger-svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" y1="6" x2="20" y2="6" className="nav-line line-top" />
              <line x1="4" y1="12" x2="20" y2="12" className="nav-line line-mid" />
              <line x1="4" y1="18" x2="20" y2="18" className="nav-line line-bot" />
            </svg>
          </button>
        </div>
      </header>

      {/* Full-Screen Menu Overlay (z-index: 100) */}
      {showOverlay && (
        <div
          ref={overlayRef}
          className={`mobile-nav-overlay ${useFixedPosition ? "fixed" : "absolute"} ${
            isMenuOpen ? "open" : ""
          }`}
          aria-hidden={!isMenuOpen}
        >
          {/* Ambient Glow Orbs */}
          <div className="nav-ambient-orb orb-1" />
          <div className="nav-ambient-orb orb-2" />

          {/* Menu Content Container */}
          <div className="overlay-body">
            <div className="nav-menu-container">
              <ul className="nav-links-list" role="menu">
                {menuItems.map((item, idx) => {
                  const isActive = pathname === item.href;

                  return (
                    <li
                      key={idx}
                      role="none"
                      className="nav-link-item"
                      ref={(el) => {
                        if (el) itemsRef.current[idx] = el;
                      }}
                    >
                      <Link
                        role="menuitem"
                        href={item.href}
                        className={`nav-link ${isActive ? "active" : ""}`}
                        onClick={handleLinkClick}
                      >
                        <div className="nav-link-content">
                          <span className="nav-link-text">{item.label}</span>
                        </div>

                        <div className="nav-link-actions">
                          {isActive && <span className="active-dot" />}
                          <ArrowRight className="nav-link-arrow" />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Footer / CTA section inside overlay */}
            <div className="overlay-footer" ref={footerRef}>
              <div className="cta-card">
                <div className="cta-text-group">
                  <div className="cta-badge">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Have a project?</span>
                  </div>
                  <h4 className="cta-heading">Let&apos;s build something great</h4>
                </div>
                <Link
                  href="/contact"
                  className="cta-button"
                  onClick={handleLinkClick}
                >
                  <span>Let&apos;s Talk</span>
                  <Send className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="footer-meta">
                <span className="meta-text">© {new Date().getFullYear()} ClayTech</span>
                <Link href="/admin" className="meta-admin-link" onClick={handleLinkClick}>
                  Admin Area
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

