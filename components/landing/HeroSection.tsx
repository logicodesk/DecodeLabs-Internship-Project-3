"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ConditionalSignUpButton } from "@/components/shared/ConditionalSignUpButton";
import { Sparkles, ArrowRight, Wand2, Play, Building2, Trees, Flame, Waves } from "lucide-react";
import Image from "next/image";

const DEMO_PROMPTS = [
  "A cyberpunk city at night with neon lights",
  "An ethereal forest with glowing mushrooms",
  "A majestic dragon soaring through storm clouds",
  "A futuristic space station orbiting Earth",
  "A serene Japanese garden in autumn",
];

const SHOWCASE_IMAGES = [
  {
    url: "https://image.pollinations.ai/prompt/A%20cyberpunk%20city%20at%20night%20with%20neon%20lights%2C%20cinematic%20lighting%2C%208k?width=400&height=500&model=flux&nologo=true&seed=12345",
    alt: "Cyberpunk city artwork",
    fallback: "from-fuchsia-600 via-slate-950 to-cyan-500",
    Icon: Building2,
  },
  {
    url: "https://image.pollinations.ai/prompt/An%20ethereal%20fantasy%20forest%20with%20glowing%20mushrooms%2C%20mystical%20atmosphere%2C%208k?width=400&height=500&model=flux&nologo=true&seed=67890",
    alt: "Fantasy forest artwork",
    fallback: "from-emerald-500 via-slate-950 to-violet-500",
    Icon: Trees,
  },
  {
    url: "https://image.pollinations.ai/prompt/A%20majestic%20dragon%20soaring%20through%20storm%20clouds%2C%20cinematic%2C%20fantasy%20art%2C%208k?width=400&height=500&model=flux&nologo=true&seed=11111",
    alt: "Dragon artwork",
    fallback: "from-amber-500 via-rose-950 to-indigo-600",
    Icon: Flame,
  },
  {
    url: "https://image.pollinations.ai/prompt/A%20beautiful%20aurora%20borealis%20over%20snowy%20mountains%2C%20photorealistic%2C%208k?width=400&height=500&model=flux&nologo=true&seed=22222",
    alt: "Aurora borealis artwork",
    fallback: "from-teal-400 via-slate-950 to-blue-700",
    Icon: Waves,
  },
];

export function HeroSection() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [inputValue, setInputValue] = useState(DEMO_PROMPTS[0]);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const handlePromptCycle = () => {
    const next = (promptIndex + 1) % DEMO_PROMPTS.length;
    setPromptIndex(next);
    setInputValue(DEMO_PROMPTS[next]);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/8 rounded-full blur-[100px]" />
        <div className="grid-pattern absolute inset-0 opacity-30" />
      </div>

      <div className="container mx-auto px-4">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-violet-500/30 text-sm text-violet-300">
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span>Powered by Flux AI · 100% Free · No Registration Required</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center max-w-5xl mx-auto mb-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight tracking-tight mb-6">
            Transform Your Ideas Into{" "}
            <span className="gradient-text">Stunning AI Art</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Generate high-quality AI artwork instantly from simple text prompts. No skills required — just describe your vision.
          </p>
        </motion.div>

        {/* Demo Prompt Input */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-2xl mx-auto mb-10"
        >
          <div className="relative glass-card p-2 gradient-border">
            <div className="flex items-center gap-3">
              <div className="flex-1 flex items-center gap-3 px-3 py-2">
                <Wand2 className="h-5 w-5 text-violet-400 flex-shrink-0" />
                <input
                  suppressHydrationWarning
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Describe your artwork..."
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none"
                />
              </div>
              <button
                suppressHydrationWarning
                onClick={handlePromptCycle}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                title="Try another prompt"
              >
                <Play className="h-4 w-4" />
              </button>
              <ConditionalSignUpButton mode="modal">
                <button suppressHydrationWarning className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold hover:opacity-90 transition-all duration-300 whitespace-nowrap shadow-lg hover:shadow-violet-500/30">
                  <Sparkles className="h-4 w-4" />
                  Generate
                </button>
              </ConditionalSignUpButton>
            </div>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-3">
            Click &quot;Try&quot; to cycle through sample prompts
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <ConditionalSignUpButton mode="modal">
            <button suppressHydrationWarning className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold text-base hover:opacity-90 transition-all duration-300 shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5 glow-violet group">
              <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              Start Creating for Free
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </ConditionalSignUpButton>
          <button
            suppressHydrationWarning
            onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 px-8 py-4 rounded-xl glass border border-white/10 text-foreground font-medium text-base hover:bg-white/5 transition-all duration-300"
          >
            Explore Features
          </button>
        </motion.div>

        {/* Image Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative"
        >
          {/* Stats Bar */}
          <div className="flex justify-center gap-8 mb-8">
            {[
              { value: "Flux", label: "Image Model" },
              { value: "5", label: "Aspect Ratios" },
              { value: "1-4", label: "Images per Prompt" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold font-display gradient-text">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {SHOWCASE_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                className="relative aspect-[4/5] rounded-xl overflow-hidden group cursor-pointer hover-card"
                aria-label={img.alt}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${img.fallback}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_28%),radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.14),transparent_30%)]" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img.Icon className="h-14 w-14 text-white/80 drop-shadow-lg" />
                  </div>
                </div>
                {!failedImages[i] && (
                  <Image
                    src={img.url}
                    alt=""
                    fill
                    unoptimized
                    onError={() => setFailedImages((current) => ({ ...current, [i]: true }))}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-xs text-white/90 truncate">{img.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
