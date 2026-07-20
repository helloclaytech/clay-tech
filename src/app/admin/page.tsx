"use strict";
"use client";

import React, { useState, useEffect } from "react";
import { Users2, Mail, Newspaper, Eye, TrendingUp, RefreshCw, Loader2 } from "lucide-react";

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
      <div className="py-20 flex flex-col items-center justify-center space-y-2">
        <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        <p className="text-zinc-500 text-xs">Loading analytics data...</p>
      </div>
    );
  }

  const statCards = [
    { name: "Active Leads", value: stats?.leads || 0, icon: Users2, color: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10" },
    { name: "Direct Queries", value: stats?.messages || 0, icon: Mail, color: "text-violet-400 bg-violet-500/5 border-violet-500/10" },
    { name: "Newsletter Subs", value: stats?.subscribers || 0, icon: Newspaper, color: "text-blue-400 bg-blue-500/5 border-blue-500/10" },
    { name: "Simulated Visitors", value: stats?.visitors || 0, icon: Eye, color: "text-green-400 bg-green-500/5 border-green-500/10" },
  ];

  return (
    <div className="space-y-10">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard Overview</h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">Real-time status updates and page activity charts.</p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors text-xs font-semibold disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
          <span>Refresh Stats</span>
        </button>
      </div>

      {/* Grid of Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className={`p-6 rounded-2xl border flex flex-col justify-between h-36 ${card.color}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">{card.name}</span>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-white text-3xl font-black tracking-tight">{card.value}</span>
            </div>
          );
        })}
      </div>

      {/* Detailed charts logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Page views rankings */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-6">
          <h2 className="text-white text-base font-bold flex items-center space-x-2">
            <TrendingUp className="w-4.5 h-4.5 text-cyan-400" />
            <span>SEO Page View Analytics</span>
          </h2>
          <div className="space-y-4">
            {analytics.map((item, idx) => {
              const maxViews = analytics[0]?.views || 1;
              const barPercent = Math.min(100, Math.round((item.views / maxViews) * 100));
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs text-zinc-400 font-semibold">
                    <span className="truncate max-w-[80%]">{item.page}</span>
                    <span className="text-white">{item.views.toLocaleString()} views</span>
                  </div>
                  <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-900">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-violet-600 h-full rounded-full"
                      style={{ width: `${barPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Quick summary details */}
        <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-white text-base font-bold">Workspace Configuration</h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Database connection status: <strong className="text-cyan-400">Cached Client Active</strong>. All requests to leads and messages are logged.
            </p>
            <div className="space-y-2 text-xs font-semibold text-zinc-400 pt-2 border-t border-zinc-800/60">
              <div className="flex justify-between">
                <span>Domain Status:</span>
                <span className="text-green-400">Active (claytech.site)</span>
              </div>
              <div className="flex justify-between">
                <span>SSL Link:</span>
                <span className="text-green-400">Secure (HTTPS)</span>
              </div>
              <div className="flex justify-between">
                <span>Static Build:</span>
                <span className="text-cyan-400">NextJS Node Runtime</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-zinc-950/60 border border-zinc-800/60 rounded-xl text-[10px] text-zinc-500 font-semibold leading-relaxed">
            Note: Direct Contact logs are filterable under the messages layout, and Project Proposals can be viewed under leads.
          </div>
        </div>
      </div>
    </div>
  );
}
