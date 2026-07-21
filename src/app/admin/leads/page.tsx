"use strict";
"use client";

import React, { useState, useEffect } from "react";
import { Users2, Calendar, Phone, Mail, FileText, CheckCircle2, Loader2, Award, Search, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface Lead {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  budget: string;
  timeline: string;
  services: string[];
  details: string;
  status: string;
  createdAt: string;
}

const statusOptions = ["New", "In Progress", "Contacted", "Closed"];

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchLeads = async () => {
    try {
      const res = await fetch("/api/lead");
      const data = await res.json();
      if (res.ok && data.success) {
        setLeads(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleStatusChange = async (id: string, nextStatus: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/lead", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: nextStatus })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLeads((prev) =>
          prev.map((l) => (l._id === id ? { ...l, status: nextStatus } : l))
        );

        // Trigger confetti!
        if (nextStatus === "Closed") {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      } else {
        alert("Failed to update status.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.services && lead.services.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));

    const matchesStatus = statusFilter === "All" || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center space-y-3">
        <Loader2 className="w-9 h-9 text-cyan-400 animate-spin" />
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider animate-pulse">Loading leads data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Users2 className="w-8 h-8 text-cyan-400" />
            <span>Active Project Leads</span>
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1.5 font-medium">Review budgets, timelines, and services requested by prospects.</p>
        </div>

        {/* Filters Group */}
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-550" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-zinc-950/60 border border-white/5 text-white rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/5 placeholder-zinc-500 font-semibold"
              placeholder="Search name, company, service..."
            />
          </div>
        </div>
      </div>

      {/* Tabs Filter */}
      <div className="flex space-x-1.5 bg-zinc-900/50 p-1.5 rounded-2xl border border-white/5 w-fit">
        {["All", ...statusOptions].map((tab) => {
          const count = tab === "All" ? leads.length : leads.filter((l) => l.status === tab).length;
          const isActive = statusFilter === tab;
          return (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? "bg-zinc-800 text-cyan-400 shadow-inner"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Leads List */}
      {filteredLeads.length > 0 ? (
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredLeads.map((lead, idx) => (
              <motion.div
                key={lead._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.3) }}
                className="p-6 rounded-3xl bg-zinc-950/40 border border-white/5 space-y-6 shadow-lg backdrop-blur-sm relative"
              >
                {/* Accent line on left based on status */}
                <div className={`absolute left-0 top-6 bottom-6 w-0.5 rounded-r-full ${
                  lead.status === "New" ? "bg-cyan-500" :
                  lead.status === "In Progress" ? "bg-violet-500" :
                  lead.status === "Contacted" ? "bg-blue-500" : "bg-emerald-500"
                }`} />

                {/* Header row */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
                  <div>
                    <h3 className="text-white text-lg font-extrabold">{lead.name}</h3>
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mt-0.5">
                      {lead.company ? `${lead.company}` : "Individual Client"}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    {/* Status Editor */}
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status:</span>
                      <div className="relative">
                        <select
                          value={lead.status}
                          disabled={updatingId === lead._id}
                          onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                          className="bg-zinc-900 border border-white/5 text-zinc-300 font-bold text-xs rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer hover:bg-zinc-850 transition-colors disabled:opacity-50"
                        >
                          {statusOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-zinc-950 text-white font-bold text-xs">{opt}</option>
                          ))}
                        </select>
                        {updatingId === lead._id && (
                          <div className="absolute inset-0 bg-zinc-900/50 flex items-center justify-center rounded-xl">
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="text-zinc-500 text-xs font-bold flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {new Date(lead.createdAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                      })}
                    </span>
                  </div>
                </div>

                {/* Core Parameters Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
                  {/* Contact info */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Channels</span>
                    <a href={`mailto:${lead.email}`} className="flex items-center space-x-2 text-zinc-400 hover:text-cyan-400 font-bold truncate">
                      <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                      <span className="truncate">{lead.email}</span>
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    </a>
                    {lead.phone && (
                      <a href={`tel:${lead.phone}`} className="flex items-center space-x-2 text-zinc-400 hover:text-cyan-400 font-bold">
                        <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span>{lead.phone}</span>
                      </a>
                    )}
                  </div>

                  {/* Project Scale */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Project Parameters</span>
                    <p className="text-zinc-300 font-bold flex items-center gap-1.5">
                      Budget: <span className="text-cyan-400 font-extrabold">{lead.budget || "Not Specified"}</span>
                    </p>
                    <p className="text-zinc-400 font-bold">Timeline: {lead.timeline || "Not Specified"}</p>
                  </div>

                  {/* Services Checkbox lists */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Services Requested</span>
                    <div className="flex flex-wrap gap-1.5">
                      {lead.services && lead.services.length > 0 ? (
                        lead.services.map((svc) => (
                          <span key={svc} className="text-[9px] font-extrabold bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                            {svc}
                          </span>
                        ))
                      ) : (
                        <span className="text-zinc-650 text-xs font-semibold">General Proposal</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Message Details */}
                {lead.details && (
                  <div className="p-4.5 rounded-2xl bg-zinc-950/60 border border-white/[0.03] text-xs sm:text-sm text-zinc-350 leading-relaxed flex items-start space-x-3 select-text">
                    <FileText className="w-4.5 h-4.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <p className="whitespace-pre-wrap">{lead.details}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-24 border border-zinc-900 rounded-3xl bg-zinc-900/10">
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">No matching project proposal leads found.</p>
        </div>
      )}
    </div>
  );
}
