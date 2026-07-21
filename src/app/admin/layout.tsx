"use strict";
"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Users2,
  Mail,
  LogOut,
  Loader2,
  Sparkles,
  User,
  ShieldCheck,
  Menu,
  X
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setLoading(false);
      return;
    }

    const checkSession = async () => {
      try {
        const res = await fetch("/api/admin/auth");
        const data = await res.json();
        
        if (res.ok && data.authenticated) {
          setAuthenticated(true);
        } else {
          router.push("/admin/login");
        }
      } catch (err) {
        router.push("/admin/login");
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, [isLoginPage, router]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      router.push("/admin/login");
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#030308] flex flex-col items-center justify-center space-y-4 z-50">
        <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
        <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest animate-pulse">Verifying Admin Session...</span>
      </div>
    );
  }

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!authenticated) {
    return null;
  }

  const sidebarLinks = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Leads", href: "/admin/leads", icon: Users2 },
    { name: "Messages", href: "/admin/contacts", icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-[#030308] text-zinc-100 flex flex-col lg:flex-row relative">
      {/* Background radial highlights */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/5 to-violet-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-violet-500/5 to-pink-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Mobile Top Bar */}
      <header className="lg:hidden h-16 bg-[#030308]/80 border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-40 backdrop-blur-xl">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-violet-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs font-extrabold tracking-widest uppercase text-white">Clay Tech Panel</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-zinc-400 hover:text-white p-1"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-[#080810]/70 border-r border-white/5 backdrop-blur-xl z-30 transition-transform duration-300 transform lg:translate-x-0 lg:static flex flex-col justify-between p-6 ${
        mobileMenuOpen ? "translate-x-0 pt-20 lg:pt-6" : "-translate-x-full lg:translate-x-0"
      }`}>
        <div>
          {/* Brand header */}
          <div className="hidden lg:flex items-center space-x-2.5 pb-6 border-b border-white/5 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-violet-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-xs font-black text-white uppercase tracking-widest block">Clay Tech Panel</span>
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-semibold">Active Session</span>
            </div>
          </div>

          {/* Navigation link list */}
          <nav className="space-y-1.5">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center space-x-3.5 px-4.5 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 select-none ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-cyan-500/30 text-cyan-400 font-extrabold shadow-sm shadow-cyan-500/5 scale-[1.02]"
                      : "text-zinc-400 hover:bg-white/[0.03] hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout block */}
        <div className="space-y-5 pt-6 border-t border-white/5">
          <div className="flex items-center space-x-3 px-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-700 flex items-center justify-center text-zinc-300 border border-white/10 relative">
              <User className="w-4 h-4" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-[#030308] rounded-full" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Administrator</span>
              <span className="text-[9px] text-zinc-500 flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3 h-3 text-cyan-400" /> Secure Mode
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3.5 px-4 py-3.5 rounded-xl text-sm font-bold text-zinc-500 hover:text-red-400 hover:bg-red-500/5 border border-transparent hover:border-red-500/10 transition-all duration-200 cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm lg:hidden z-20"
        />
      )}

      {/* Main Dashboard panel */}
      <main className="flex-1 p-6 sm:p-10 relative overflow-y-auto z-10">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
