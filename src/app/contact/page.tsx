"use strict";
"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  MessageCircle,
  Instagram,
  MapPin,
  Send,
  Loader2,
  CheckCircle,
  Sparkles,
  Phone
} from "lucide-react";
import confetti from "canvas-confetti";

const budgets = ["₹15,000 - ₹35,000", "₹35,000 - ₹75,000", "₹75,000 - ₹1.5L+", "Custom Budget"];
const timelines = ["Less than 1 month", "1 - 2 months", "3+ months", "Flexible"];
const availableServices = [
  "Web Design",
  "Website Development",
  "Custom Software Development",
  "AI Solutions",
  "SEO",
  "Digital Marketing",
  "Website Maintenance"
];

function ContactFormInner() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const interestParam = searchParams.get("interest");

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [details, setDetails] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Pre-fill fields from search parameters
  useEffect(() => {
    if (planParam) {
      if (planParam === "starter") {
        setBudget("₹15,000 - ₹35,000");
        setSelectedServices(["Website Development"]);
      } else if (planParam === "professional") {
        setBudget("₹35,000 - ₹75,000");
        setSelectedServices(["Website Development", "Web Design"]);
      } else if (planParam === "enterprise") {
        setBudget("₹75,000 - ₹1.5L+");
        setSelectedServices(["Custom Software Development", "AI Solutions"]);
      }
    }

    if (interestParam) {
      // Map slug interest to checkboxes
      if (interestParam.includes("nextjs") || interestParam.includes("react") || interestParam.includes("angular") || interestParam.includes("website-development")) {
        setSelectedServices((prev) => Array.from(new Set([...prev, "Website Development"])));
      } else if (interestParam.includes("seo") || interestParam.includes("technical") || interestParam.includes("local")) {
        setSelectedServices((prev) => Array.from(new Set([...prev, "SEO"])));
      } else if (interestParam.includes("ai") || interestParam.includes("chatbot")) {
        setSelectedServices((prev) => Array.from(new Set([...prev, "AI Solutions"])));
      } else if (interestParam.includes("saas") || interestParam.includes("manufacturing")) {
        setSelectedServices((prev) => Array.from(new Set([...prev, "Custom Software Development"])));
      } else if (interestParam.includes("design") || interestParam.includes("landing")) {
        setSelectedServices((prev) => Array.from(new Set([...prev, "Web Design"])));
      } else if (interestParam.includes("maintenance")) {
        setSelectedServices((prev) => Array.from(new Set([...prev, "Website Maintenance"])));
      }
    }
  }, [planParam, interestParam]);

  const handleServiceChange = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Choose contact api or lead api
      const targetApi = budget !== "" ? "/api/lead" : "/api/contact";
      const payload = {
        name,
        email,
        phone,
        company,
        budget,
        timeline,
        services: selectedServices,
        details,
        message: details || "Project discussion lead request."
      };

      const res = await fetch(targetApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to record query request. Please check fields and try again.");
      }

      setIsSubmitted(true);
      setIsSubmitting(false);

      // Trigger Confetti!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "An unexpected error occurred.");
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="p-8 rounded-3xl border border-cyan-500/30 bg-cyan-500/5 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mx-auto">
          <CheckCircle className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Proposal Request Received!</h2>
          <p className="text-zinc-400 text-sm max-w-sm mx-auto leading-relaxed">
            Thank you for reaching out to Clay Tech. One of our lead software developers will review your parameters and email you back within 24 hours.
          </p>
        </div>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setCompany("");
            setBudget("");
            setTimeline("");
            setDetails("");
            setSelectedServices([]);
          }}
          className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white rounded-lg text-xs font-semibold"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 p-8 rounded-3xl shadow-sm">
      {errorMessage && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-semibold">
          {errorMessage}
        </div>
      )}

      {/* Row 1: Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Your Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-zinc-200 focus:border-cyan-500/40 dark:bg-zinc-950 dark:border-zinc-800 dark:focus:border-cyan-500/30 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-650 transition-colors"
            placeholder="e.g. Rahul Sharma"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Your Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-zinc-200 focus:border-cyan-500/40 dark:bg-zinc-950 dark:border-zinc-800 dark:focus:border-cyan-500/30 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-650 transition-colors"
            placeholder="e.g. rahul@company.com"
          />
        </div>
      </div>

      {/* Row 2: Phone & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-zinc-200 focus:border-cyan-500/40 dark:bg-zinc-950 dark:border-zinc-800 dark:focus:border-cyan-500/30 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-655 transition-colors"
            placeholder="e.g. +91 98765 43210"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Company Name</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-zinc-200 focus:border-cyan-500/40 dark:bg-zinc-950 dark:border-zinc-800 dark:focus:border-cyan-500/30 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-655 transition-colors"
            placeholder="e.g. Apex Startups"
          />
        </div>
      </div>

      {/* Checkboxes: Services Interested */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">Services Interested</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {availableServices.map((svc) => {
            const checked = selectedServices.includes(svc);
            return (
              <button
                type="button"
                key={svc}
                onClick={() => handleServiceChange(svc)}
                className={`px-4 py-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  checked
                    ? "bg-cyan-500/10 border-cyan-500/40 text-cyan-600 dark:text-cyan-400 font-bold"
                    : "bg-white border-zinc-200 text-zinc-650 hover:border-zinc-300 hover:text-zinc-900 dark:bg-zinc-950 dark:border-zinc-850 dark:text-zinc-400 dark:hover:border-zinc-800 dark:hover:text-white"
                }`}
              >
                <span>{svc}</span>
                {checked && <span className="text-xs font-black">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 3: Budget & Timeline Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Budget */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Estimated Budget</label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-zinc-200 focus:border-cyan-550/40 dark:bg-zinc-950 dark:border-zinc-800 dark:focus:border-cyan-500/30 text-zinc-600 focus:text-zinc-900 dark:text-zinc-400 dark:focus:text-white rounded-xl text-sm focus:outline-none cursor-pointer transition-colors"
          >
            <option value="" className="bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-400">Select a budget range</option>
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white">{b}</option>
            ))}
          </select>
        </div>

        {/* Timeline */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Target Timeline</label>
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-zinc-200 focus:border-cyan-550/40 dark:bg-zinc-950 dark:border-zinc-800 dark:focus:border-cyan-500/30 text-zinc-600 focus:text-zinc-900 dark:text-zinc-400 dark:focus:text-white rounded-xl text-sm focus:outline-none cursor-pointer transition-colors"
          >
            <option value="" className="bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-400">Select target timeline</option>
            {timelines.map((t) => (
              <option key={t} value={t} className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white">{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Textarea: Details */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Project Details / Message</label>
        <textarea
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full px-4 py-3 bg-white border border-zinc-200 focus:border-cyan-500/40 dark:bg-zinc-950 dark:border-zinc-800 dark:focus:border-cyan-500/30 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none resize-none placeholder-zinc-400 dark:placeholder-zinc-650 transition-colors"
          placeholder="Briefly describe your requirements or queries here..."
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-600 hover:to-violet-700 text-white font-bold text-sm sm:text-base rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/10 disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Sending Proposal...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Proposal Request</span>
          </>
        )}
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <div className="relative py-10 md:py-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Let&apos;s Build Together</span>
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
            Contact <span className="text-gradient-cyan-purple">Our Team</span>
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg">
            Ready to design a new website, build scalable SaaS platforms, or automate customer service? Complete our questionnaire to get a layout plan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start max-w-6xl mx-auto">
          {/* Form Side */}
          <div className="lg:col-span-2">
            <Suspense
              fallback={
                <div className="p-12 text-center bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-3xl">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto text-cyan-400 mb-2" />
                  <p className="text-zinc-500 text-xs">Loading contact parameters...</p>
                </div>
              }
            >
              <ContactFormInner />
            </Suspense>
          </div>

          {/* Details Sidebar & Map Side */}
          <div className="space-y-6">
            {/* Quick Contacts Block */}
            <div className="p-6 rounded-2xl bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-850 space-y-6">
              <h3 className="text-zinc-900 dark:text-white text-base font-bold">Office Channels</h3>
              
              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href="mailto:helloclaytech@gmail.com"
                  className="flex items-center space-x-3 text-zinc-650 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 group-hover:border-cyan-500/20 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase">Email Us</p>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-300 leading-snug">
                      helloclaytech@gmail.com<br />
                      contact.claytech@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/+917395884405"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-zinc-650 dark:text-zinc-400 hover:text-green-600 dark:hover:text-green-400 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 group-hover:border-green-500/20 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase">WhatsApp</p>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-300">+91 73958 84405</p>
                  </div>
                </a>

                <div className="flex items-center space-x-3 text-zinc-650 dark:text-zinc-400 group">
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase">Call Support</p>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-300">+91 73958 84405</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Google Map Mockup */}
            <div className="p-6 rounded-2xl bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-850 relative overflow-hidden h-64 flex flex-col justify-between">
              {/* Neon styled graphic background */}
              <div className="absolute inset-0 bg-zinc-100 dark:bg-zinc-950 transition-colors" />
              <div className="absolute inset-0 bg-grid-pattern opacity-30" />
              {/* City Map vector glow lookalike */}
              <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-gradient-to-tr from-cyan-500/10 to-violet-500/10 dark:from-cyan-500/20 dark:to-violet-500/20 rounded-full blur-2xl transform -translate-x-1/2 -translate-y-1/2" />
              
              <div className="relative z-10 p-3 bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-850 rounded-xl max-w-[200px] flex items-center space-x-2 shadow-md">
                <MapPin className="w-4 h-4 text-cyan-600 dark:text-cyan-400 animate-bounce flex-shrink-0" />
                <span className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300">Bharath Nagar, Bengaluru, KA</span>
              </div>

              <div className="relative z-10 text-[10px] text-zinc-400 dark:text-zinc-500 uppercase font-black tracking-wider">
                Clay Tech Office
              </div>
            </div>

            {/* Social channels links footer */}
            <div className="flex items-center justify-center space-x-3 p-4 rounded-xl bg-zinc-100/40 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-900">
              <a href="https://www.instagram.com/clay_.tech?igsh=c3pxaGhhejlqcW9y&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-pink-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
