"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { PromptInput } from "@/components/generate/PromptInput";
import { GenerationControls } from "@/components/generate/GenerationControls";
import { GenerateButton } from "@/components/generate/GenerateButton";
import { ImageGrid } from "@/components/generate/ImageGrid";
import { Sparkles, History } from "lucide-react";
import type { Resolution, AspectRatio, ImageCount, GenerationResult } from "@/types";
import toast from "react-hot-toast";
import Link from "next/link";

export default function DashboardPage() {
  // Prompt state
  const [prompt, setPrompt] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [isEnhancing, setIsEnhancing] = useState(false);

  // Generation params
  const [resolution, setResolution] = useState<Resolution>("512x512");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("1:1");
  const [count, setCount] = useState<ImageCount>(1);

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generations, setGenerations] = useState<GenerationResult[]>([]);

  const handleEnhance = useCallback(async () => {
    if (!prompt.trim()) return;
    setIsEnhancing(true);
    try {
      const res = await fetch("/api/enhance-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.success && data.data?.enhancedPrompt) {
        setEnhancedPrompt(data.data.enhancedPrompt);
        toast.success("Prompt enhanced!");
      } else {
        toast.error(data.error || "Failed to enhance prompt");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setIsEnhancing(false);
    }
  }, [prompt]);

  const handleGenerate = useCallback(async () => {
    const activePrompt = enhancedPrompt || prompt;
    if (!activePrompt.trim()) {
      toast.error("Please enter a prompt first");
      return;
    }

    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          enhancedPrompt: enhancedPrompt || undefined,
          resolution,
          aspectRatio,
          count,
        }),
      });
      const data = await res.json();
      if (data.success && data.data?.generation) {
        setGenerations((prev) => [data.data.generation, ...prev]);
        toast.success(`${count} ${count === 1 ? "image" : "images"} generated!`);
      } else {
        toast.error(data.error || "Generation failed. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }, [prompt, enhancedPrompt, resolution, aspectRatio, count]);

  const handleFavoriteToggle = useCallback((id: string, favorite: boolean) => {
    setGenerations((prev) =>
      prev.map((g) => (g.id === id ? { ...g, favorite } : g))
    );
  }, []);

  const handleDelete = useCallback((id: string) => {
    setGenerations((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const handleReset = useCallback(() => {
    setEnhancedPrompt("");
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold font-display flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            AI Studio
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Describe your vision and watch it come to life
          </p>
        </div>
        <Link
          href="/history"
          className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
        >
          <History className="h-4 w-4" />
          <span className="hidden sm:inline">View History</span>
        </Link>
      </motion.div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="xl:col-span-1 space-y-5"
        >
          <div className="glass-card p-5 space-y-5 gradient-border">
            <PromptInput
              prompt={prompt}
              enhancedPrompt={enhancedPrompt}
              isEnhancing={isEnhancing}
              onPromptChange={(v) => {
                setPrompt(v);
                if (enhancedPrompt) setEnhancedPrompt("");
              }}
              onEnhance={handleEnhance}
              onReset={handleReset}
            />
          </div>

          <div className="glass-card p-5 gradient-border">
            <GenerationControls
              resolution={resolution}
              aspectRatio={aspectRatio}
              count={count}
              onResolutionChange={setResolution}
              onAspectRatioChange={setAspectRatio}
              onCountChange={setCount}
            />
          </div>

          <GenerateButton
            isGenerating={isGenerating}
            disabled={!prompt.trim()}
            count={count}
            onClick={handleGenerate}
          />

          {/* Tips */}
          <div className="glass rounded-xl p-4 border border-white/5">
            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
              💡 Pro Tips
            </p>
            <ul className="space-y-1.5 text-xs text-muted-foreground/80">
              <li>• Use the Enhance button for better results</li>
              <li>• Be descriptive: include style, mood, lighting</li>
              <li>• Try different resolutions for different uses</li>
              <li>• Generate 4 images to explore variations</li>
            </ul>
          </div>
        </motion.div>

        {/* Results Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="xl:col-span-2"
        >
          {!isGenerating && generations.length === 0 ? (
            <div className="glass-card h-full min-h-[400px] flex flex-col items-center justify-center gap-6 gradient-border p-8">
              <div className="relative">
                <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 flex items-center justify-center">
                  <Sparkles className="h-12 w-12 text-primary/60" />
                </div>
                <div className="absolute inset-0 rounded-3xl bg-primary/5 blur-xl animate-pulse" />
              </div>
              <div className="text-center space-y-2 max-w-sm">
                <h3 className="text-xl font-semibold font-display">
                  Your Canvas Awaits
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Enter a prompt, enhance it with AI, and click Generate to create stunning artwork.
                </p>
              </div>
              {/* Sample prompts */}
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  "Cyberpunk city at dusk",
                  "Enchanted forest spirit",
                  "Galaxy in a glass bottle",
                ].map((sample) => (
                  <button
                    key={sample}
                    onClick={() => setPrompt(sample)}
                    className="px-3 py-1.5 rounded-lg glass border border-white/10 text-xs text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <ImageGrid
              generations={generations}
              isGenerating={isGenerating}
              generatingCount={count}
              onFavoriteToggle={handleFavoriteToggle}
              onDelete={handleDelete}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
