"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ImageCard } from "./ImageCard";
import type { GenerationResult } from "@/types";
import { ImageIcon } from "lucide-react";

interface ImageGridProps {
  generations: GenerationResult[];
  isGenerating: boolean;
  generatingCount: number;
  onFavoriteToggle: (id: string, favorite: boolean) => void;
  onDelete: (id: string) => void;
}

function SkeletonCard({ index }: { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="glass-card overflow-hidden"
    >
      <div className="relative aspect-square bg-muted/30 overflow-hidden">
        <div className="shimmer absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="relative">
            <div className="h-12 w-12 rounded-full border-2 border-primary/20 border-t-primary/60 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <ImageIcon className="h-5 w-5 text-primary/40" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground animate-pulse">Generating...</p>
        </div>
      </div>
      <div className="p-3 space-y-2">
        <div className="h-3 w-3/4 rounded bg-muted/50 shimmer" />
        <div className="h-3 w-1/2 rounded bg-muted/50 shimmer" />
      </div>
    </motion.div>
  );
}

export function ImageGrid({
  generations,
  isGenerating,
  generatingCount,
  onFavoriteToggle,
  onDelete,
}: ImageGridProps) {
  const allImages = generations.flatMap((g) =>
    g.imageUrls.map((url) => ({ url, generation: g }))
  );

  if (!isGenerating && allImages.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">
          {isGenerating
            ? `Generating ${generatingCount} ${generatingCount === 1 ? "image" : "images"}...`
            : `${allImages.length} ${allImages.length === 1 ? "Image" : "Images"} Generated`}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <AnimatePresence mode="popLayout">
          {/* Skeleton loaders */}
          {isGenerating &&
            Array.from({ length: generatingCount }).map((_, i) => (
              <SkeletonCard key={`skeleton-${i}`} index={i} />
            ))}

          {/* Generated images */}
          {allImages.map(({ url, generation }, i) => (
            <ImageCard
              key={`${generation.id}-${i}`}
              imageUrl={url}
              generation={generation}
              onFavoriteToggle={onFavoriteToggle}
              onDelete={onDelete}
              index={i}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
