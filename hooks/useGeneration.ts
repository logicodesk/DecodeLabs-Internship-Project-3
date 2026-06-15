"use client";

import { useState, useCallback } from "react";
import type { GenerationResult, Resolution, AspectRatio, ImageCount } from "@/types";
import toast from "react-hot-toast";

export function useGeneration() {
  const [prompt, setPrompt] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generations, setGenerations] = useState<GenerationResult[]>([]);
  const [resolution, setResolution] = useState<Resolution>("1024x1024");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("1:1");
  const [count, setCount] = useState<ImageCount>(1);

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
      toast.error("Network error");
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
        toast.error(data.error || "Generation failed");
      }
    } catch {
      toast.error("Network error");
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

  return {
    prompt, setPrompt,
    enhancedPrompt, setEnhancedPrompt,
    isEnhancing, isGenerating,
    generations,
    resolution, setResolution,
    aspectRatio, setAspectRatio,
    count, setCount,
    handleEnhance, handleGenerate,
    handleFavoriteToggle, handleDelete,
  };
}
