"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { Sparkles, Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/types";
import { isClerkEnabled } from "@/lib/auth-config";

// ── Clerk nav components (lazily loaded only when Clerk is enabled) ───────────
const ClerkDesktopAuth = isClerkEnabled()
  ? dynamic(() => import("./ClerkNavAuth").then((m) => m.ClerkDesktopAuth))
  : null;

const ClerkMobileAuth = isClerkEnabled()
  ? dynamic(() => import("./ClerkNavAuth").then((m) => m.ClerkMobileAuth))
  : null;

// ── Anonymous (no Clerk) nav buttons ──────────────────────────────────────────
function AnonymousNavButtons() {
  return (
    <Link
      href="/dashboard"
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5"
    >
      <Zap className="h-4 w-4" />
      Open Studio
    </Link>
  );
}

function AnonymousMobileButtons({ onClose }: { onClose: () => void }) {
  return (
    <Link
      href="/dashboard"
      className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold"
      onClick={onClose}
    >
      <Zap className="h-4 w-4" />
      Open Studio
    </Link>
  );
}

// ── Main Navbar ───────────────────────────────────────────────────────────────
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "py-3 glass border-b border-white/5 shadow-lg shadow-black/20"
          : "py-5 bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div className="absolute inset-0 rounded-xl bg-violet-500/40 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="text-xl font-bold font-display gradient-text">ArtificAI</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-violet-500 to-cyan-500 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {ClerkDesktopAuth ? <ClerkDesktopAuth /> : <AnonymousNavButtons />}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden glass border-t border-white/5 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground py-2 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
                {ClerkMobileAuth ? (
                  <ClerkMobileAuth onClose={() => setIsMobileMenuOpen(false)} />
                ) : (
                  <AnonymousMobileButtons onClose={() => setIsMobileMenuOpen(false)} />
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
