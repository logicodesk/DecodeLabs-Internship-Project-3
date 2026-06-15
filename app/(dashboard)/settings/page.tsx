"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Settings, Shield, User, Palette } from "lucide-react";
import { isClerkEnabled } from "@/lib/auth-config";
import { clerkAppearance } from "@/lib/clerk-appearance";

// Lazily load Clerk UserProfile only when Clerk is enabled
const ClerkUserProfile = isClerkEnabled()
  ? dynamic(() => import("@clerk/nextjs").then((m) => m.UserProfile))
  : null;

const ClerkUserStats = isClerkEnabled()
  ? dynamic(() => import("./ClerkUserStats").then((m) => m.ClerkUserStats))
  : null;

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold font-display flex items-center gap-2">
          <Settings className="h-6 w-6 text-primary" />
          Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage your account and preferences
        </p>
      </motion.div>

      {/* Account Stats — real Clerk data when available */}
      {ClerkUserStats ? (
        <ClerkUserStats />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            { icon: User, label: "Account Status", value: "Anonymous", color: "text-emerald-400" },
            { icon: Shield, label: "Auth Provider", value: "None", color: "text-violet-400" },
            { icon: Palette, label: "AI Provider", value: "Pollinations", color: "text-cyan-400" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card p-4 gradient-border">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-white/5 flex items-center justify-center">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className={`text-sm font-semibold ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Clerk UserProfile or Anonymous Info */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {ClerkUserProfile ? (
          <ClerkUserProfile
            appearance={{
              ...clerkAppearance,
              elements: {
                ...clerkAppearance.elements,
                rootBox: "w-full",
                card: "border border-white/10 shadow-2xl w-full",
                pageScrollBox: "p-6",
              },
            }}
          />
        ) : (
          <div className="glass-card p-8 gradient-border text-center space-y-4">
            <div className="h-16 w-16 mx-auto rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 flex items-center justify-center">
              <User className="h-8 w-8 text-primary/60" />
            </div>
            <div>
              <h3 className="text-lg font-semibold font-display">Anonymous Mode</h3>
              <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
                You&apos;re using ArtificAI without authentication. To enable user accounts,
                configure your Clerk API keys in the <code className="text-xs px-1.5 py-0.5 rounded bg-white/5 border border-white/10">.env.local</code> file.
              </p>
            </div>
            <div className="glass rounded-xl p-4 text-left text-xs text-muted-foreground max-w-sm mx-auto space-y-1">
              <p className="font-semibold text-foreground mb-2">Required Variables:</p>
              <p><code>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...</code></p>
              <p><code>CLERK_SECRET_KEY=sk_test_...</code></p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
