"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface GenerateButtonProps {
  isGenerating: boolean;
  disabled?: boolean;
  count: number;
  onClick: () => void;
}

export function GenerateButton({ isGenerating, disabled, count, onClick }: GenerateButtonProps) {
  return (
    <motion.button
      id="generate-btn"
      onClick={onClick}
      disabled={disabled || isGenerating}
      whileHover={!disabled && !isGenerating ? { scale: 1.02 } : {}}
      whileTap={!disabled && !isGenerating ? { scale: 0.98 } : {}}
      className={cn(
        "relative w-full py-4 rounded-2xl font-bold text-base text-white",
        "bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600",
        "transition-all duration-300 overflow-hidden",
        "shadow-lg shadow-violet-500/20",
        !disabled && !isGenerating && "hover:shadow-violet-500/40 hover:shadow-xl",
        (disabled || isGenerating) && "opacity-70 cursor-not-allowed"
      )}
    >
      {/* Shimmer overlay when generating */}
      {isGenerating && (
        <div className="absolute inset-0 shimmer" />
      )}

      {/* Glow pulse */}
      {!disabled && !isGenerating && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-600/20 to-cyan-600/20 blur-xl animate-pulse-glow" />
      )}

      <span className="relative flex items-center justify-center gap-3">
        {isGenerating ? (
          <>
            <div className="flex gap-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="h-2 w-2 rounded-full bg-white"
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
            <span>Generating {count} {count === 1 ? "image" : "images"}...</span>
          </>
        ) : (
          <>
            <Zap className="h-5 w-5" />
            <span>
              Generate {count} {count === 1 ? "Image" : "Images"}
            </span>
            <Sparkles className="h-5 w-5" />
          </>
        )}
      </span>
    </motion.button>
  );
}
