"use strict";
"use client";

import React, { useState, useEffect } from "react";
import { Users2, Calendar, Phone, Mail, FileText, CheckCircle2, Loader2, Award } from "lucide-react";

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

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    fetchLeads();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-2">
        <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        <p className="text-zinc-500 text-xs">Loading leads data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center space-x-2">
          <Users2 className="w-8 h-8 text-cyan-400" />
          <span>Active Project Leads</span>
        </h1>
        <p className="text-zinc-500 text-xs sm:text-sm mt-1">Review budgets, timelines, and services requested by prospects.</p>
      </div>

      {/* Leads list table/cards */}
      {leads.length > 0 ? (
        <div className="space-y-6">
          {leads.map((lead) => (
            <div
              key={lead._id}
              className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-6"
            >
              {/* Header row */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800/60 pb-4">
                <div>
                  <h3 className="text-white text-lg font-bold">{lead.name}</h3>
                  <p className="text-zinc-500 text-xs font-medium">
                    {lead.company ? `${lead.company}` : "Personal Request"}
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-xs font-semibold">
                  <span className="px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 uppercase tracking-wider text-[10px]">
                    Status: {lead.status}
                  </span>
                  <span className="text-zinc-500 font-semibold">
                    {new Date(lead.createdAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric"
                    })}
                  </span>
                </div>
              </div>

              {/* Core Parameters Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm">
                {/* Contact info */}
                <div className="space-y-2">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-wider block">Prospect Channels</span>
                  <a href={`mailto:${lead.email}`} className="flex items-center space-x-2 text-zinc-400 hover:text-cyan-400 truncate">
                    <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span className="truncate">{lead.email}</span>
                  </a>
                  {lead.phone && (
                    <a href={`tel:${lead.phone}`} className="flex items-center space-x-2 text-zinc-400 hover:text-cyan-400">
                      <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                      <span>{lead.phone}</span>
                    </a>
                  )}
                </div>

                {/* Project Scale */}
                <div className="space-y-2">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-wider block">Scale & Budget</span>
                  <p className="text-zinc-300 font-bold">Budget: {lead.budget || "Not Specified"}</p>
                  <p className="text-zinc-400 text-xs font-medium">Timeline: {lead.timeline || "Not Specified"}</p>
                </div>

                {/* Services Checkbox lists */}
                <div className="space-y-2">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-wider block">Services Requested</span>
                  <div className="flex flex-wrap gap-1.5">
                    {lead.services.map((svc) => (
                      <span key={svc} className="text-[10px] font-semibold bg-zinc-850 px-2 py-0.5 rounded text-zinc-400 border border-zinc-800">
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Message Details */}
              {lead.details && (
                <div className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-850 text-xs sm:text-sm text-zinc-400 leading-relaxed flex items-start space-x-3">
                  <FileText className="w-4.5 h-4.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <p>{lead.details}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border border-zinc-900 rounded-3xl bg-zinc-900/10">
          <p className="text-zinc-500 text-sm">No project proposal leads recorded yet.</p>
        </div>
      )}
    </div>
  );
}
