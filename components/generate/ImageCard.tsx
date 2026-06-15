"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Download,
  Heart,
  Trash2,
  Copy,
  Check,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { cn, generateImageFilename, downloadImage } from "@/lib/utils";
import type { GenerationResult } from "@/types";
import toast from "react-hot-toast";

interface ImageCardProps {
  imageUrl: string;
  generation: GenerationResult;
  onFavoriteToggle: (id: string, favorite: boolean) => void;
  onDelete: (id: string) => void;
  index?: number;
}

export function ImageCard({
  imageUrl,
  generation,
  onFavoriteToggle,
  onDelete,
  index = 0,
}: ImageCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isFav, setIsFav] = useState(generation.favorite);
  const [isFaving, setIsFaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleFavorite = async () => {
    setIsFaving(true);
    try {
      const res = await fetch("/api/favorite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: generation.id, favorite: !isFav }),
      });
      if (res.ok) {
        setIsFav(!isFav);
        onFavoriteToggle(generation.id, !isFav);
        toast.success(isFav ? "Removed from favorites" : "Added to favorites!");
      }
    } catch {
      toast.error("Failed to update favorite");
    } finally {
      setIsFaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this image?")) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/image?id=${generation.id}`, { method: "DELETE" });
      if (res.ok) {
        onDelete(generation.id);
        toast.success("Image deleted");
      }
    } catch {
      toast.error("Failed to delete");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCopyUrl = async () => {
    await navigator.clipboard.writeText(imageUrl);
    setCopied(true);
    toast.success("Image URL copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    downloadImage(imageUrl, generateImageFilename(generation.prompt));
    toast.success("Downloading image...");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative glass-card overflow-hidden hover-card"
    >
      {/* Image */}
      <div className="relative aspect-square bg-muted/30 overflow-hidden">
        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div className="shimmer absolute inset-0" />
            <Loader2 className="h-6 w-6 text-muted-foreground/40 animate-spin relative z-10" />
            <p className="text-[10px] text-muted-foreground/50 relative z-10 text-center px-4">
              Generating image…<br />Please wait
            </p>
          </div>
        )}
        <Image
          src={imageUrl}
          alt={generation.prompt}
          fill
          className={cn(
            "object-cover transition-all duration-500",
            "group-hover:scale-105",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoad={() => setIsLoaded(true)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          unoptimized
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Actions */}
          <div className="absolute bottom-0 left-0 right-0 p-3 flex items-center gap-1.5">
            {/* Download */}
            <button
              id={`download-${generation.id}`}
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/15 backdrop-blur-sm text-white text-xs font-medium hover:bg-white/25 transition-colors"
              title="Download"
            >
              <Download className="h-3.5 w-3.5" />
              Save
            </button>

            {/* Copy URL */}
            <button
              id={`copy-url-${generation.id}`}
              onClick={handleCopyUrl}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/15 backdrop-blur-sm text-white text-xs font-medium hover:bg-white/25 transition-colors"
              title="Copy URL"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied!" : "URL"}
            </button>

            {/* Open in new tab */}
            <a
              href={imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-7 h-7 rounded-lg bg-white/15 backdrop-blur-sm text-white hover:bg-white/25 transition-colors ml-auto"
              title="Open in new tab"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Top action buttons */}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Favorite */}
          <button
            id={`fav-${generation.id}`}
            onClick={handleFavorite}
            disabled={isFaving}
            className={cn(
              "h-8 w-8 rounded-lg backdrop-blur-sm flex items-center justify-center transition-all duration-200",
              isFav
                ? "bg-rose-500/80 text-white"
                : "bg-black/30 text-white hover:bg-rose-500/60"
            )}
            title={isFav ? "Remove from favorites" : "Add to favorites"}
          >
            {isFaving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Heart className={cn("h-3.5 w-3.5", isFav && "fill-white")} />
            )}
          </button>

          {/* Delete */}
          <button
            id={`delete-${generation.id}`}
            onClick={handleDelete}
            disabled={isDeleting}
            className="h-8 w-8 rounded-lg bg-black/30 backdrop-blur-sm text-white hover:bg-destructive/70 flex items-center justify-center transition-all duration-200"
            title="Delete"
          >
            {isDeleting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Trash2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Caption */}
      <div className="p-3">
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {generation.enhancedPrompt || generation.prompt}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[10px] text-muted-foreground/60 font-mono">
            {generation.resolution}
          </span>
          <span className="text-[10px] text-muted-foreground/40">·</span>
          <span className="text-[10px] text-muted-foreground/60">
            {generation.aspectRatio}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
