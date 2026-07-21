"use client";

import React, { useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle, Home, Compass } from "lucide-react";
import confetti from "canvas-confetti";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "";

  useEffect(() => {
    // Trigger confetti explosion on mount
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#06b6d4", "#7c3aed", "#3b82f6"]
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#06b6d4", "#7c3aed", "#3b82f6"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }, []);

  return (
    <div className="relative min-h-[75vh] flex items-center justify-center py-16 px-4 overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] bg-gradient-to-tr from-cyan-500/10 to-violet-500/10 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-2xl text-center"
      >
        {/* Animated Check Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
          className="w-20 h-20 rounded-full bg-cyan-500/10 dark:bg-cyan-500/5 border border-cyan-500/30 flex items-center justify-center text-cyan-500 dark:text-cyan-400 mx-auto mb-8 shadow-lg shadow-cyan-500/5"
        >
          <CheckCircle className="w-10 h-10" />
        </motion.div>

        {/* Narrative / Title */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white mb-4"
        >
          {name ? `Thank You, ${name}!` : "Thank You!"}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto mb-10 leading-relaxed"
        >
          We have received your request. Our engineering team is already analyzing your parameters to draft a customized technical blueprint.
        </motion.p>

        {/* Step Timeline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left mb-12 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/10 backdrop-blur-md"
        >
          <div className="space-y-2 p-3">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-bold flex items-center justify-center border border-cyan-500/30">1</span>
              <h3 className="font-bold text-zinc-900 dark:text-white text-sm">Review</h3>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
              Our lead architects review your project requirements and technical stack within 12 hours.
            </p>
          </div>

          <div className="space-y-2 p-3 border-t md:border-t-0 md:border-l border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-bold flex items-center justify-center border border-violet-500/30">2</span>
              <h3 className="font-bold text-zinc-900 dark:text-white text-sm">Strategy</h3>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
              We compile case references and estimate roadmap timelines matching your targets.
            </p>
          </div>

          <div className="space-y-2 p-3 border-t md:border-t-0 md:border-l border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-pink-500/20 text-pink-600 dark:text-pink-400 text-xs font-bold flex items-center justify-center border border-pink-500/30">3</span>
              <h3 className="font-bold text-zinc-900 dark:text-white text-sm">Call</h3>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
              We send you a custom calendar invite to finalize project scoping and developer allocation.
            </p>
          </div>
        </motion.div>

        {/* Buttons / Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl font-bold bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white transition-all duration-300 shadow-md shadow-cyan-500/10 hover:scale-[1.02]"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl font-bold border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/10 hover:bg-white dark:hover:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300 transition-all duration-300 hover:scale-[1.02]"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Services</span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-[75vh] flex items-center justify-center text-zinc-400 bg-white dark:bg-zinc-950">Loading...</div>}>
      <ThankYouContent />
    </Suspense>
  );
}
