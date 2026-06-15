"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { ImageCard } from "@/components/generate/ImageCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import type { GenerationResult } from "@/types";
import toast from "react-hot-toast";
import Link from "next/link";

export default function FavoritesPage() {
  const [generations, setGenerations] = useState<GenerationResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchFavorites = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/history?favoritesOnly=true&pageSize=50");
        const data = await res.json();
        if (data.success) {
          setGenerations(data.data.generations);
          setTotal(data.data.total);
        }
      } catch {
        toast.error("Failed to load favorites");
      } finally {
        setIsLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  const handleFavoriteToggle = (id: string, favorite: boolean) => {
    if (!favorite) {
      // Remove from favorites view when unfavorited
      setGenerations((prev) => prev.filter((g) => g.id !== id));
      setTotal((prev) => prev - 1);
    } else {
      setGenerations((prev) => prev.map((g) => (g.id === id ? { ...g, favorite } : g)));
    }
  };

  const handleDelete = (id: string) => {
    setGenerations((prev) => prev.filter((g) => g.id !== id));
    setTotal((prev) => prev - 1);
  };

  const allImages = generations.flatMap((g) =>
    g.imageUrls.map((url) => ({ url, generation: g }))
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold font-display flex items-center gap-2">
            <Heart className="h-6 w-6 text-rose-400 fill-rose-400" />
            Favorites
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {total > 0 ? `${total} saved images` : "Your saved masterpieces"}
          </p>
        </div>
      </motion.div>

      {/* Content */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" text="Loading favorites..." />
        </div>
      ) : allImages.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No favorites yet"
          description="Click the heart icon on any image to save it here for quick access."
          action={
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg"
            >
              Start Generating
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {allImages.map(({ url, generation }, i) => (
            <ImageCard
              key={`${generation.id}-${i}`}
              imageUrl={url}
              generation={generation}
              onFavoriteToggle={handleFavoriteToggle}
              onDelete={handleDelete}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  );
}
