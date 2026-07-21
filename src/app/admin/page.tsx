"use strict";
"use client";

import React, { useState, useEffect } from "react";
import { Users2, Mail, Newspaper, Eye, TrendingUp, RefreshCw, Loader2, Info, Compass, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface Stats {
  leads: number;
  messages: number;
  subscribers: number;
  visitors: number;
}

interface PageView {
  page: string;
  views: number;
}

const getPageIcon = (page: string) => {
  if (page.includes("service")) return Compass;
  if (page.includes("about")) return Info;
  if (page.includes("contact")) return Mail;
  return Eye;
};

export default function AdminOverview() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [analytics, setAnalytics] = useState<PageView[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      if (res.ok && data.success) {
        setStats(data.stats);
        setAnalytics(data.analytics);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchStats();
  };

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center space-y-3">
        <Loader2 className="w-9 h-9 text-cyan-400 animate-spin" />
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider animate-pulse">Loading analytics data...</p>
      </div>
    );
  }

  const statCards = [
    { name: "Active Leads", value: stats?.leads || 0, icon: Users2, color: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10 hover:border-cyan-500/20 hover:shadow-cyan-500/[0.02]" },
    { name: "Direct Queries", value: stats?.messages || 0, icon: Mail, color: "text-violet-400 bg-violet-500/5 border-violet-500/10 hover:border-violet-500/20 hover:shadow-violet-500/[0.02]" },
    { name: "Newsletter Subs", value: stats?.subscribers || 0, icon: Newspaper, color: "text-blue-400 bg-blue-500/5 border-blue-500/10 hover:border-blue-500/20 hover:shadow-blue-500/[0.02]" },
    { name: "Simulated Visitors", value: stats?.visitors || 0, icon: Eye, color: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10 hover:border-emerald-500/20 hover:shadow-emerald-500/[0.02]" },
  ];

  return (
    <div className="space-y-10">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Dashboard Overview</h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1.5 font-medium">Real-time status updates and page activity charts.</p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-zinc-950/60 border border-white/5 text-zinc-400 hover:text-white transition-all text-xs font-bold uppercase tracking-wider disabled:opacity-50 cursor-pointer select-none"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
          <span>Refresh Stats</span>
        </button>
      </div>

      {/* Grid of Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`p-6 rounded-2xl border flex flex-col justify-between h-36 transition-all duration-300 ${card.color} shadow-lg`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{card.name}</span>
                <Icon className="w-5 h-5 opacity-80" />
              </div>
              <span className="text-white text-3xl sm:text-4xl font-black tracking-tight">{card.value}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Detailed charts logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Page views rankings */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-zinc-950/40 border border-white/5 space-y-6 shadow-xl backdrop-blur-sm">
          <h2 className="text-white text-base font-black flex items-center space-x-2.5">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <span>SEO Page View Analytics</span>
          </h2>
          <div className="space-y-5">
            {analytics.map((item, idx) => {
              const maxViews = analytics[0]?.views || 1;
              const barPercent = Math.min(100, Math.round((item.views / maxViews) * 100));
              const PageIcon = getPageIcon(item.page);

              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs text-zinc-400 font-bold">
                    <span className="flex items-center gap-2 truncate max-w-[80%] text-zinc-300">
                      <PageIcon className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                      <span className="truncate">{item.page}</span>
                    </span>
                    <span className="text-white font-extrabold">{item.views.toLocaleString()} views</span>
                  </div>
                  <div className="w-full bg-zinc-900/50 h-2 rounded-full overflow-hidden border border-white/[0.02]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${barPercent}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                      className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-violet-500 h-full rounded-full shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Quick summary details */}
        <div className="p-6 rounded-3xl bg-zinc-950/40 border border-white/5 space-y-6 flex flex-col justify-between shadow-xl backdrop-blur-sm">
          <div className="space-y-5">
            <h3 className="text-white text-base font-black">System Status</h3>
            <p className="text-zinc-400 text-xs leading-relaxed font-medium">
              Database connection status: <strong className="text-cyan-400 font-bold">Cached Client Active</strong>. Fallback local caches are automatically enabled to protect lead intakes.
            </p>
            <div className="space-y-3.5 text-xs font-bold text-zinc-400 pt-4 border-t border-white/5">
              <div className="flex justify-between items-center">
                <span>Domain Status:</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px]">
                  Active (claytech.site)
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>SSL Link:</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px]">
                  Secure (HTTPS)
                </span>
              </div>
              <div className="flex justify-between items-center text-zinc-400">
                <span>NextJS Runtime:</span>
                <span className="text-cyan-400 text-xs">Node Serverless</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-zinc-950/60 border border-white/5 rounded-2xl text-[10px] text-zinc-500 font-bold leading-relaxed uppercase tracking-wider">
            Note: User queries are accessible under the Messages tab, and project proposals can be reviewed under Leads.
          </div>
        </div>
      </div>
    </div>
  );
}
