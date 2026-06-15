"use client";

import { motion } from "framer-motion";
import { ConditionalSignUpButton } from "@/components/shared/ConditionalSignUpButton";
import { Check, Database, Sparkles, Wand2 } from "lucide-react";

const availableNow = [
  "Free image generation through Pollinations Flux",
  "Prompt enhancement through Pollinations text generation",
  "1, 2, or 4 images from a single prompt",
  "5 supported aspect ratios and resolutions up to 1536px",
  "History, favorites, and delete actions when Supabase is configured",
  "Clerk sign-in and sign-up when Clerk keys are configured",
];

const setupRequired = [
  "Run supabase/schema.sql in your Supabase SQL editor",
  "Add SUPABASE_SERVICE_ROLE_KEY for server-side database writes",
  "Keep Clerk webhook enabled to sync new users automatically",
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-amber-500/30 text-sm text-amber-300 mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Current build</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Available{" "}
            <span className="gradient-text">Right Now</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            This local build is free to use and includes the features already implemented in the codebase.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 border border-violet-500/40 gradient-border"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg mb-4">
              <Wand2 className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold font-display mb-2">Free AI Studio</h3>
            <p className="text-sm text-muted-foreground mb-6">
              No paid plans are wired into this project yet. The current app focuses on generation, saved history, favorites, and downloads.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {availableNow.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <ConditionalSignUpButton mode="modal">
              <button
                suppressHydrationWarning
                className="w-full sm:w-auto py-3 px-6 rounded-xl font-semibold transition-all duration-300 shadow-lg glow-violet hover:-translate-y-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-90"
              >
                Start Creating
              </button>
            </ConditionalSignUpButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-6 border border-white/10"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg mb-4">
              <Database className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold font-display mb-2">Database Setup</h3>
            <p className="text-sm text-muted-foreground mb-5">
              These items are required before history and favorites can save reliably.
            </p>
            <ul className="space-y-3">
              {setupRequired.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
