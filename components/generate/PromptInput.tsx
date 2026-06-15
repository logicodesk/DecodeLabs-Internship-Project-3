"use client";

import { useRef } from "react";
import { Wand2, Copy, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface PromptInputProps {
  prompt: string;
  enhancedPrompt: string;
  isEnhancing: boolean;
  onPromptChange: (value: string) => void;
  onEnhance: () => void;
  onReset: () => void;
}

export function PromptInput({
  prompt,
  enhancedPrompt,
  isEnhancing,
  onPromptChange,
  onEnhance,
  onReset,
}: PromptInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const displayPrompt = enhancedPrompt || prompt;
  const charCount = displayPrompt.length;
  const maxChars = 2000;

  const handleCopy = async () => {
    if (!displayPrompt) return;
    await navigator.clipboard.writeText(displayPrompt);
    toast.success("Prompt copied to clipboard!");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Wand2 className="h-4 w-4 text-primary" />
          Your Prompt
        </label>
        <span
          className={cn(
            "text-xs tabular-nums",
            charCount > maxChars * 0.9 ? "text-destructive" : "text-muted-foreground"
          )}
        >
          {charCount}/{maxChars}
        </span>
      </div>

      {/* Textarea */}
      <div className="relative glass-card gradient-border focus-within:ring-1 focus-within:ring-primary/50 transition-all duration-200">
        <textarea
          ref={textareaRef}
          id="prompt-input"
          value={displayPrompt}
          onChange={(e) => {
            onPromptChange(e.target.value);
          }}
          placeholder="Describe the image you want to create... e.g. 'A majestic dragon soaring through storm clouds at sunset'"
          className="w-full bg-transparent text-foreground placeholder:text-muted-foreground/60 text-sm leading-relaxed resize-none outline-none p-4 min-h-[120px] max-h-[240px]"
          maxLength={maxChars}
        />

        {/* Enhanced badge — sits below text, left-aligned */}
        {enhancedPrompt && (
          <div className="flex items-center gap-1 px-3 pb-2">
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 border border-primary/30">
              <Sparkles className="h-3 w-3 text-primary" />
              <span className="text-xs text-primary font-medium">Enhanced</span>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          id="enhance-prompt-btn"
          onClick={onEnhance}
          disabled={!prompt.trim() || isEnhancing}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
            "bg-gradient-to-r from-violet-600 to-cyan-600 text-white",
            "hover:opacity-90 hover:-translate-y-0.5 shadow-md hover:shadow-violet-500/25",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0"
          )}
        >
          {isEnhancing ? (
            <>
              <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Enhancing...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Enhance Prompt
            </>
          )}
        </button>

        <button
          id="copy-prompt-btn"
          onClick={handleCopy}
          disabled={!displayPrompt.trim()}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium glass border border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Copy className="h-4 w-4" />
          Copy Prompt
        </button>

        {enhancedPrompt && (
          <button
            id="reset-prompt-btn"
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium glass border border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-200"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
