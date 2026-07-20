"use strict";
"use client";

import React, { useState, useEffect } from "react";
import { Mail, Calendar, Trash2, Loader2, ArrowRight } from "lucide-react";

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

  useEffect(() => {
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
    fetchMessages();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-2">
        <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        <p className="text-zinc-500 text-xs">Loading contact queries...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center space-x-2">
          <Mail className="w-8 h-8 text-cyan-400" />
          <span>Contact Messages</span>
        </h1>
        <p className="text-zinc-500 text-xs sm:text-sm mt-1 font-medium">Review customer enquiries submitted through contact forms.</p>
      </div>

      {/* Messages list */}
      {messages.length > 0 ? (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-4"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-white font-bold text-base">{msg.name}</h3>
                  <a href={`mailto:${msg.email}`} className="text-cyan-400 hover:text-cyan-300 text-xs font-semibold">
                    {msg.email}
                  </a>
                  {msg.phone && (
                    <p className="text-zinc-500 text-xs mt-0.5">Phone: {msg.phone}</p>
                  )}
                </div>
                <div className="text-zinc-500 text-xs flex items-center space-x-1.5">
                  <Calendar className="w-4 h-4" />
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

              <div className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-850 text-zinc-300 text-xs sm:text-sm leading-relaxed">
                {msg.message}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border border-zinc-900 rounded-3xl bg-zinc-900/10">
          <p className="text-zinc-500 text-xs">No direct enquiry messages recorded yet.</p>
        </div>
      )}
    </div>
  );
}
