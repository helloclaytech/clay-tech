"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { mockPricingPlans } from "@/lib/mockData";
import ElectricBorder from "@/components/ElectricBorder";

export default function Pricing() {
  return (
    <div className="relative py-10 md:py-16 overflow-hidden">
      {/* Background Animated Blob */}
      <div className="clay-blob clay-blob-hero" aria-hidden="true" />

      {/* Background radial effects */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 text-zinc-900 dark:text-white">
            Simple, Transparent <span className="text-gradient-cyan-purple">Pricing</span>
          </h1>
          <p className="text-zinc-650 dark:text-zinc-400 text-base sm:text-lg leading-relaxed">
            Select a project configuration option that corresponds to your target scale, budget, and features checklist.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-20 max-w-6xl mx-auto">
          {mockPricingPlans.map((plan, idx) => {
            const cardContent = (
              <div className={`p-8 rounded-3xl flex flex-col justify-between h-full bg-white/80 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 relative ${
                plan.popular ? "shadow-xl dark:shadow-cyan-500/5" : "shadow-md"
              }`}>
                <div>
                  {/* Plan Header */}
                  <div className="mb-6">
                    {plan.popular && (
                      <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 text-[10px] font-black uppercase text-white tracking-widest shadow-md z-10">
                        <Sparkles className="w-3 h-3" />
                        <span>Most Popular</span>
                      </span>
                    )}
                    <h3 className="text-zinc-900 dark:text-white text-xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                      {plan.description}
                    </p>
                    <div className="flex items-baseline">
                      <span className="text-zinc-900 dark:text-white text-3xl sm:text-4.5xl font-black tracking-tight">
                        {plan.price}
                      </span>
                      {plan.name !== "Enterprise" && (
                        <span className="text-zinc-500 text-sm ml-2 font-medium">starting</span>
                      )}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="border-t border-zinc-100 dark:border-zinc-800/80 pt-6 mb-8">
                    <ul className="space-y-3.5">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start space-x-3 text-zinc-650 dark:text-zinc-300">
                          <div className="w-5 h-5 rounded-full bg-cyan-550/10 border border-cyan-550/20 dark:border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </div>
                          <span className="text-xs sm:text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Button */}
                <div>
                  <Link
                    href={`/contact?plan=${plan.name.toLowerCase()}`}
                    className={`w-full inline-flex items-center justify-center space-x-2 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                      plan.popular
                        ? "bg-cyan-600 hover:bg-cyan-550 text-white shadow-lg shadow-cyan-500/10"
                        : "bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-700"
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative h-full flex flex-col justify-between"
              >
                {plan.popular ? (
                  <ElectricBorder
                    color="#06b6d4"
                    speed={1.2}
                    chaos={0.08}
                    borderRadius={24}
                    className="h-full"
                    style={{ height: '100%' }}
                  >
                    {cardContent}
                  </ElectricBorder>
                ) : (
                  cardContent
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Pricing notice footer */}
        <div className="p-6 rounded-2xl bg-zinc-50/40 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-900 text-center max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-zinc-650 dark:text-zinc-400 text-xs sm:text-sm">
          <ShieldCheck className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
          <span>
            Have unique custom requests? All custom features, APIs, CRM linkages, and dashboards are evaluated individually. <strong>No hidden costs.</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
