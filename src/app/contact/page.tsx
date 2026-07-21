"use strict";
"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Mail,
  MessageCircle,
  Instagram,
  MapPin,
  Send,
  Loader2,
  CheckCircle,
  Sparkles,
  Phone,
  User,
  Building,
  DollarSign,
  Calendar,
  MessageSquare,
  ChevronDown
} from "lucide-react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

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

interface CustomSelectProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
  placeholder: string;
  icon: React.ReactNode;
}

function CustomSelect({ label, value, onChange, options, placeholder, icon }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="space-y-1.5 relative w-full" ref={containerRef}>
      <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
        {label}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between pl-11 pr-4 py-3 bg-zinc-50 focus:bg-white border border-zinc-250 focus:border-cyan-500/60 dark:bg-zinc-950/60 dark:focus:bg-zinc-950 dark:border-zinc-850 dark:focus:border-cyan-500/40 text-zinc-800 dark:text-zinc-300 rounded-xl text-sm focus:outline-none cursor-pointer transition-all duration-200"
        >
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            {icon}
          </div>
          <span className={value ? "text-zinc-900 dark:text-white" : "text-zinc-400 dark:text-zinc-550"}>
            {value || placeholder}
          </span>
          <ChevronDown className={`w-4 h-4 text-zinc-400 dark:text-zinc-550 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute z-50 left-0 right-0 mt-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl overflow-hidden"
            >
              <ul className="max-h-60 overflow-y-auto py-1.5">
                <li
                  onClick={() => {
                    onChange("");
                    setIsOpen(false);
                  }}
                  className="px-4 py-2.5 text-sm text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-950 cursor-pointer flex items-center justify-between"
                >
                  <span>{placeholder}</span>
                </li>
                {options.map((opt) => (
                  <li
                    key={opt}
                    onClick={() => {
                      onChange(opt);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2.5 text-sm cursor-pointer flex items-center justify-between transition-colors duration-150 ${
                      value === opt
                        ? "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-semibold"
                        : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-950"
                    }`}
                  >
                    <span>{opt}</span>
                    {value === opt && <span className="text-[10px] font-bold text-cyan-500 dark:text-cyan-400">✓</span>}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ContactFormInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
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

      setIsSubmitting(false);
      router.push(`/thank-you?name=${encodeURIComponent(name)}`);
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
    <form onSubmit={handleSubmit} className="space-y-6 bg-white/80 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-800/80 p-6 sm:p-10 rounded-3xl shadow-xl dark:shadow-black/40 backdrop-blur-md transition-all duration-300 relative overflow-hidden">
      {/* Visual top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-violet-600" />

      {errorMessage && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-semibold">
          {errorMessage}
        </div>
      )}

      {/* Row 1: Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Your Name *</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 dark:text-zinc-500" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-zinc-50 focus:bg-white border border-zinc-250 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/10 dark:bg-zinc-950/60 dark:focus:bg-zinc-950 dark:border-zinc-850 dark:focus:border-cyan-500/40 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-650 transition-all duration-200"
              placeholder="Name"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Your Email *</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 dark:text-zinc-500" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-zinc-50 focus:bg-white border border-zinc-250 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/10 dark:bg-zinc-950/60 dark:focus:bg-zinc-950 dark:border-zinc-850 dark:focus:border-cyan-500/40 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-650 transition-all duration-200"
              placeholder="Email"
            />
          </div>
        </div>
      </div>

      {/* Row 2: Phone & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Phone Number</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 dark:text-zinc-500" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-zinc-50 focus:bg-white border border-zinc-250 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/10 dark:bg-zinc-950/60 dark:focus:bg-zinc-950 dark:border-zinc-850 dark:focus:border-cyan-500/40 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-650 transition-all duration-200"
              placeholder="Phone number"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Company Name</label>
          <div className="relative">
            <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 dark:text-zinc-500" />
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-zinc-50 focus:bg-white border border-zinc-250 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/10 dark:bg-zinc-950/60 dark:focus:bg-zinc-950 dark:border-zinc-850 dark:focus:border-cyan-500/40 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-650 transition-all duration-200"
              placeholder="Company name"
            />
          </div>
        </div>
      </div>

      {/* Checkboxes: Services Interested */}
      <div className="space-y-3">
        <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">Services Interested</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {availableServices.map((svc) => {
            const checked = selectedServices.includes(svc);
            return (
              <button
                type="button"
                key={svc}
                onClick={() => handleServiceChange(svc)}
                className={`px-4 py-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all duration-200 cursor-pointer select-none active:scale-[0.98] ${
                  checked
                    ? "bg-cyan-550/10 border-cyan-500/40 text-cyan-600 dark:text-cyan-400 font-bold shadow-sm shadow-cyan-500/5"
                    : "bg-zinc-50 border-zinc-200 text-zinc-650 hover:border-zinc-300 hover:text-zinc-900 dark:bg-zinc-950/60 dark:border-zinc-850 dark:text-zinc-400 dark:hover:border-zinc-800 dark:hover:text-white"
                }`}
              >
                <span>{svc}</span>
                <span className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition-all ${
                  checked
                    ? "bg-cyan-500 border-cyan-500 text-white"
                    : "border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                }`}>
                  {checked && <span className="text-[10px] font-black">✓</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>

       {/* Row 3: Budget & Timeline Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Budget */}
        <CustomSelect
          label="Estimated Budget"
          value={budget}
          onChange={setBudget}
          options={budgets}
          placeholder="Select a budget range"
          icon={<DollarSign className="w-4 h-4 text-zinc-400 dark:text-zinc-550" />}
        />

        {/* Timeline */}
        <CustomSelect
          label="Target Timeline"
          value={timeline}
          onChange={setTimeline}
          options={timelines}
          placeholder="Select target timeline"
          icon={<Calendar className="w-4 h-4 text-zinc-400 dark:text-zinc-550" />}
        />
      </div>

      {/* Textarea: Details */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Project Details / Message</label>
        <div className="relative">
          <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-zinc-400 dark:text-zinc-550" />
          <textarea
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-zinc-50 focus:bg-white border border-zinc-250 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/10 dark:bg-zinc-950/60 dark:focus:bg-zinc-950 dark:border-zinc-850 dark:focus:border-cyan-500/40 text-zinc-900 dark:text-white rounded-xl text-sm focus:outline-none resize-none placeholder-zinc-400 dark:placeholder-zinc-650 transition-all duration-200"
            placeholder="Briefly describe your requirements or queries here..."
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-600 hover:to-violet-700 text-white font-bold text-sm sm:text-base rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/10 disabled:opacity-50 cursor-pointer active:scale-[0.99]"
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
            <div className="p-6 rounded-2xl bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 space-y-6 shadow-md">
              <h3 className="text-zinc-900 dark:text-white text-base font-bold">Office Channels</h3>
              
              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href="mailto:contact.claytech@gmail.com"
                  className="flex items-center space-x-3 text-zinc-650 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-850 flex items-center justify-center text-zinc-500 dark:text-zinc-400 group-hover:border-cyan-500/20 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider">Email Us</p>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-350 leading-snug">
                      contact.claytech@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center space-x-3 text-zinc-650 dark:text-zinc-400 group">
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-855 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider">Call Support</p>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-300">+91 73958 84405</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Real Google Maps Embed */}
            <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden h-64 shadow-md group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.971775191834!2d77.5683935!3d12.973491!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1607b1bb3ef9%3A0xe54d629a8f4c4b5d!2sBharath%20Nagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1710928424911!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 dark:opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
              {/* Overlay Label */}
              <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md px-3 py-1.5 border border-zinc-200/50 dark:border-zinc-800/50 rounded-lg flex items-center space-x-1.5 shadow-md pointer-events-none">
                <MapPin className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400 animate-pulse animate-duration-1000" />
                <span className="text-[10px] font-bold text-zinc-700 dark:text-zinc-350">Bharath Nagar, Bengaluru</span>
              </div>
            </div>

            {/* Social channels links footer */}
            <div className="flex items-center justify-center space-x-3 p-4 rounded-xl bg-zinc-100/40 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-900 shadow-sm">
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
