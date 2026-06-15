"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Clock, Search, X, SlidersHorizontal } from "lucide-react";
import { ImageCard } from "@/components/generate/ImageCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import type { GenerationResult } from "@/types";
import toast from "react-hot-toast";

export default function HistoryPage() {
  const [generations, setGenerations] = useState<GenerationResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchHistory = useCallback(
    async (pageNum = 1, append = false) => {
      if (pageNum === 1) setIsLoading(true);
      try {
        const params = new URLSearchParams({
          page: pageNum.toString(),
          pageSize: "12",
          sortOrder,
          ...(debouncedSearch && { search: debouncedSearch }),
          ...(dateFrom && { dateFrom }),
          ...(dateTo && { dateTo }),
        });

        const res = await fetch(`/api/history?${params}`);
        const data = await res.json();

        if (data.success) {
          setGenerations((prev) =>
            append ? [...prev, ...data.data.generations] : data.data.generations
          );
          setTotal(data.data.total);
          setHasMore(data.data.hasMore);
          setPage(pageNum);
        }
      } catch {
        toast.error("Failed to load history");
      } finally {
        setIsLoading(false);
      }
    },
    [debouncedSearch, dateFrom, dateTo, sortOrder]
  );

  useEffect(() => {
    fetchHistory(1, false);
  }, [fetchHistory]);

  const handleFavoriteToggle = (id: string, favorite: boolean) => {
    setGenerations((prev) => prev.map((g) => (g.id === id ? { ...g, favorite } : g)));
  };

  const handleDelete = (id: string) => {
    setGenerations((prev) => prev.filter((g) => g.id !== id));
    setTotal((prev) => prev - 1);
  };

  const allImages = generations.flatMap((g) =>
    g.imageUrls.map((url) => ({ url, generation: g }))
  );

  const handleClearFilters = () => {
    setSearch("");
    setDateFrom("");
    setDateTo("");
    setSortOrder("desc");
  };

  const hasActiveFilters = search || dateFrom || dateTo || sortOrder !== "desc";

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
            <Clock className="h-6 w-6 text-primary" />
            Generation History
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {total > 0 ? `${total} total generations` : "Your past creations"}
          </p>
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-sm text-muted-foreground hover:text-foreground transition-all"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {hasActiveFilters && (
            <span className="h-2 w-2 rounded-full bg-primary" />
          )}
        </button>
      </motion.div>

      {/* Filters Panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4 gradient-border"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                id="history-search"
                type="text"
                placeholder="Search prompts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg glass border border-white/10 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>

            {/* Date From */}
            <div>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full px-3 py-2 rounded-lg glass border border-white/10 bg-transparent text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50 [color-scheme:dark]"
              />
            </div>

            {/* Date To */}
            <div>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full px-3 py-2 rounded-lg glass border border-white/10 bg-transparent text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50 [color-scheme:dark]"
              />
            </div>

            {/* Sort */}
            <div className="flex gap-2">
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
                className="flex-1 px-3 py-2 rounded-lg glass border border-white/10 bg-background text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50"
              >
                <option value="desc">Newest First</option>
                <option value="asc">Oldest First</option>
              </select>
              {hasActiveFilters && (
                <button
                  onClick={handleClearFilters}
                  className="px-3 py-2 rounded-lg glass border border-white/10 text-muted-foreground hover:text-foreground transition-colors"
                  title="Clear filters"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Content */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" text="Loading history..." />
        </div>
      ) : allImages.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="No generations yet"
          description={
            hasActiveFilters
              ? "No results match your filters. Try adjusting your search or date range."
              : "Start creating AI artwork from the dashboard. Your history will appear here."
          }
        />
      ) : (
        <div className="space-y-4">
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

          {/* Load More */}
          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                onClick={() => fetchHistory(page + 1, true)}
                className="px-6 py-3 rounded-xl glass border border-white/10 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
