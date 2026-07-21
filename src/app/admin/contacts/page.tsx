"use strict";
"use client";

import React, { useState, useEffect } from "react";
import { Mail, Calendar, Trash2, Loader2, Search, ExternalLink, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
}

export default function AdminContacts() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/contact");
      const data = await res.json();
      if (res.ok && data.success) {
        setMessages(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/contact?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m._id !== id));
      } else {
        alert("Failed to delete the message.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const filteredMessages = messages.filter((msg) => {
    const term = searchTerm.toLowerCase();
    return (
      msg.name.toLowerCase().includes(term) ||
      msg.email.toLowerCase().includes(term) ||
      (msg.phone && msg.phone.includes(term)) ||
      msg.message.toLowerCase().includes(term)
    );
  });

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center space-y-3">
        <Loader2 className="w-9 h-9 text-cyan-400 animate-spin" />
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider animate-pulse">Loading contact queries...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Mail className="w-8 h-8 text-cyan-400" />
            <span>Contact Messages</span>
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1.5 font-medium">Review customer enquiries submitted through contact forms.</p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-550" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-zinc-950/60 border border-white/5 text-white rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/5 placeholder-zinc-500 font-semibold"
            placeholder="Search name, email, or content..."
          />
        </div>
      </div>

      {/* Messages list */}
      {filteredMessages.length > 0 ? (
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredMessages.map((msg, idx) => (
              <motion.div
                key={msg._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.3) }}
                className="p-6 rounded-3xl bg-zinc-950/40 border border-white/5 space-y-5 shadow-lg backdrop-blur-sm relative group"
              >
                {/* Accent line on left */}
                <div className="absolute left-0 top-6 bottom-6 w-0.5 bg-gradient-to-b from-cyan-500 to-violet-600 rounded-r-full" />

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
                  <div>
                    <h3 className="text-white font-extrabold text-base">{msg.name}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-1 text-xs">
                      <a href={`mailto:${msg.email}`} className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1">
                        {msg.email} <ExternalLink className="w-3 h-3" />
                      </a>
                      {msg.phone && (
                        <span className="text-zinc-500 font-bold">Phone: {msg.phone}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 text-zinc-500 text-xs font-bold uppercase tracking-wider">
                    <Calendar className="w-4 h-4 text-zinc-500" />
                    <span>
                      {new Date(msg.createdAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </span>
                  </div>
                </div>

                <div className="p-4.5 rounded-2xl bg-zinc-950/60 border border-white/[0.03] text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap select-text">
                  {msg.message}
                </div>

                {/* Card Actions */}
                <div className="flex justify-end items-center gap-3">
                  <a
                    href={`mailto:${msg.email}?subject=Reply from Clay Tech&body=Hi ${msg.name},`}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white font-bold text-xs rounded-lg transition-all shadow-md shadow-cyan-500/10 cursor-pointer"
                  >
                    <span>Send Reply</span>
                  </a>
                  <button
                    onClick={() => handleDelete(msg._id)}
                    disabled={deletingId === msg._id}
                    className="inline-flex items-center space-x-1.5 px-3 py-2 bg-red-500/10 border border-red-500/20 hover:bg-red-500 hover:text-white text-red-400 font-bold text-xs rounded-lg transition-all cursor-pointer disabled:opacity-50"
                  >
                    {deletingId === msg._id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <>
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-24 border border-zinc-900 rounded-3xl bg-zinc-900/10">
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">No matching contact queries found.</p>
        </div>
      )}
    </div>
  );
}
