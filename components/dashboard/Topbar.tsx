"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { Moon, Sun, Menu, Sparkles, User } from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { isClerkEnabled } from "@/lib/auth-config";

const navItems = [
  { href: "/dashboard", label: "Generate" },
  { href: "/history", label: "History" },
  { href: "/favorites", label: "Favorites" },
  { href: "/settings", label: "Settings" },
];

// Lazily load Clerk UserButton only when Clerk is enabled
const ClerkUserButton = isClerkEnabled()
  ? dynamic(() => import("@clerk/nextjs").then((m) => m.UserButton))
  : null;

function UserAvatar() {
  if (ClerkUserButton) {
    return <ClerkUserButton afterSignOutUrl="/" />;
  }

  // Anonymous mode: simple gradient avatar
  return (
    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
      <User className="h-4 w-4 text-white" />
    </div>
  );
}

export function Topbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting for mount to render theme icon
  useEffect(() => {
    setMounted(true);
  }, []);

  const pageTitle =
    navItems.find((n) =>
      n.href === "/dashboard" ? pathname === n.href : pathname.startsWith(n.href)
    )?.label ?? "Dashboard";

  return (
    <>
      <header className="sticky top-0 z-40 glass border-b border-white/5 px-4 md:px-6 h-16 flex items-center justify-between gap-4">
        {/* Mobile: Logo + hamburger */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 md:hidden">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold font-display gradient-text">ArtificAI</span>
          </Link>
          <h1 className="hidden md:block text-lg font-semibold font-display text-foreground">
            {pageTitle}
          </h1>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="h-9 w-9 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
            aria-label="Toggle theme"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <div className="h-4 w-4" />
            )}
          </button>

          {/* User button */}
          <UserAvatar />

          {/* Mobile menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden h-9 w-9 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-foreground"
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed top-16 left-0 right-0 z-30 glass border-b border-white/5 p-4 flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  pathname === item.href || pathname.startsWith(item.href)
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {item.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
