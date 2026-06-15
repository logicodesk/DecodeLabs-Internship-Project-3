"use client";

import { motion } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import { User, Mail, Shield } from "lucide-react";

export function ClerkUserStats() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass-card p-4 gradient-border animate-pulse h-[76px]" />
        ))}
      </div>
    );
  }

  const fullName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    "Not set";

  const email =
    user?.primaryEmailAddress?.emailAddress ||
    user?.emailAddresses[0]?.emailAddress ||
    "No email";

  const authProvider =
    user?.externalAccounts[0]?.provider ||
    (user?.passwordEnabled ? "Email & Password" : "Clerk");

  const stats = [
    { icon: User, label: "Full Name", value: fullName, color: "text-emerald-400" },
    { icon: Mail, label: "Email Address", value: email, color: "text-cyan-400" },
    { icon: Shield, label: "Sign-in Method", value: authProvider, color: "text-violet-400" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="glass-card p-4 gradient-border">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className={`text-sm font-semibold ${stat.color} truncate`} title={stat.value}>
                {stat.value}
              </p>
            </div>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
