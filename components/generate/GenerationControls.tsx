"use client";

import { cn } from "@/lib/utils";
import { Monitor, Smartphone, Image as ImageIcon, LayoutGrid } from "lucide-react";
import type { Resolution, AspectRatio, ImageCount } from "@/types";

const RESOLUTIONS: { value: Resolution; label: string; desc: string }[] = [
  { value: "512x512", label: "512 × 512", desc: "Fast" },
  { value: "768x768", label: "768 × 768", desc: "Medium" },
  { value: "1024x1024", label: "1024 × 1024", desc: "Standard" },
  { value: "1024x1536", label: "1024 × 1536", desc: "Portrait" },
  { value: "1536x1024", label: "1536 × 1024", desc: "Landscape" },
];

const ASPECT_RATIOS: { value: AspectRatio; label: string; icon: React.ElementType; shape: string }[] = [
  { value: "1:1", label: "1:1", icon: LayoutGrid, shape: "h-5 w-5" },
  { value: "16:9", label: "16:9", icon: Monitor, shape: "h-4 w-6" },
  { value: "9:16", label: "9:16", icon: Smartphone, shape: "h-6 w-4" },
  { value: "4:5", label: "4:5", icon: ImageIcon, shape: "h-5 w-4" },
  { value: "3:2", label: "3:2", icon: Monitor, shape: "h-4 w-5" },
];

const COUNTS: { value: ImageCount; label: string }[] = [
  { value: 1, label: "1" },
  { value: 2, label: "2" },
  { value: 4, label: "4" },
];

interface GenerationControlsProps {
  resolution: Resolution;
  aspectRatio: AspectRatio;
  count: ImageCount;
  onResolutionChange: (v: Resolution) => void;
  onAspectRatioChange: (v: AspectRatio) => void;
  onCountChange: (v: ImageCount) => void;
}

export function GenerationControls({
  resolution,
  aspectRatio,
  count,
  onResolutionChange,
  onAspectRatioChange,
  onCountChange,
}: GenerationControlsProps) {
  return (
    <div className="space-y-5">
      {/* Resolution */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground">Resolution</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {RESOLUTIONS.map((r) => (
            <button
              key={r.value}
              id={`resolution-${r.value}`}
              onClick={() => onResolutionChange(r.value)}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-2.5 rounded-xl border text-xs font-medium transition-all duration-200",
                resolution === r.value
                  ? "border-primary/60 bg-primary/10 text-primary"
                  : "border-white/10 bg-white/3 text-muted-foreground hover:border-white/20 hover:text-foreground hover:bg-white/5"
              )}
            >
              <span className="font-mono text-[11px]">{r.label}</span>
              <span className="text-[10px] opacity-70">{r.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Aspect Ratio */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground">Aspect Ratio</label>
        <div className="flex flex-wrap gap-2">
          {ASPECT_RATIOS.map((ar) => (
            <button
              key={ar.value}
              id={`aspect-ratio-${ar.value.replace(":", "-")}`}
              onClick={() => onAspectRatioChange(ar.value)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200",
                aspectRatio === ar.value
                  ? "border-primary/60 bg-primary/10 text-primary"
                  : "border-white/10 bg-white/3 text-muted-foreground hover:border-white/20 hover:text-foreground hover:bg-white/5"
              )}
            >
              {/* Visual ratio indicator */}
              <div
                className={cn(
                  "border-2 rounded-sm flex-shrink-0",
                  aspectRatio === ar.value ? "border-primary/70" : "border-muted-foreground/40",
                  ar.value === "1:1" ? "w-4 h-4" :
                  ar.value === "16:9" ? "w-6 h-3.5" :
                  ar.value === "9:16" ? "w-3.5 h-6" :
                  ar.value === "4:5" ? "w-4 h-5" :
                  "w-5 h-4"
                )}
              />
              {ar.label}
            </button>
          ))}
        </div>
      </div>

      {/* Image Count */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground">Number of Images</label>
        <div className="flex gap-2">
          {COUNTS.map((c) => (
            <button
              key={c.value}
              id={`count-${c.value}`}
              onClick={() => onCountChange(c.value)}
              className={cn(
                "flex-1 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-200",
                count === c.value
                  ? "border-primary/60 bg-primary/10 text-primary"
                  : "border-white/10 bg-white/3 text-muted-foreground hover:border-white/20 hover:text-foreground hover:bg-white/5"
              )}
            >
              {c.label} {c.value === 1 ? "Image" : "Images"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
