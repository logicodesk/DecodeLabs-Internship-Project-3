"use client";

import { motion } from "framer-motion";
import {
  Wand2,
  Zap,
  History,
  Heart,
  Download,
  Shield,
  Layers,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Wand2,
    title: "AI Prompt Enhancement",
    description:
      "Transform simple descriptions into rich, detailed prompts that produce stunning results using our AI prompt optimizer.",
    color: "from-violet-500 to-purple-600",
    glow: "rgba(139, 92, 246, 0.3)",
  },
  {
    icon: Zap,
    title: "Lightning Fast Generation",
    description:
      "Generate high-quality images in seconds. Our optimized pipeline ensures minimal wait time even for complex artwork.",
    color: "from-cyan-500 to-blue-600",
    glow: "rgba(6, 182, 212, 0.3)",
  },
  {
    icon: Layers,
    title: "Multiple Resolutions",
    description:
      "Choose from 5 resolutions up to 1536px and 5 aspect ratios including square, portrait, landscape and social formats.",
    color: "from-pink-500 to-rose-600",
    glow: "rgba(236, 72, 153, 0.3)",
  },
  {
    icon: History,
    title: "Generation History",
    description:
      "Every image you create is saved. Search, filter by date, and revisit any generation with full prompt history.",
    color: "from-amber-500 to-orange-600",
    glow: "rgba(245, 158, 11, 0.3)",
  },
  {
    icon: Heart,
    title: "Favorites Collection",
    description:
      "Curate your best works with the favorites system. Quickly access and showcase your most loved creations.",
    color: "from-red-500 to-pink-600",
    glow: "rgba(239, 68, 68, 0.3)",
  },
  {
    icon: Download,
    title: "Instant Downloads",
    description:
      "Download any generated image in full resolution with a single click. No compression, no watermarks.",
    color: "from-emerald-500 to-teal-600",
    glow: "rgba(16, 185, 129, 0.3)",
  },
  {
    icon: Shield,
    title: "Private & Secure",
    description:
      "Your generations are private. Powered by Clerk authentication ensuring only you can access your artwork.",
    color: "from-indigo-500 to-violet-600",
    glow: "rgba(99, 102, 241, 0.3)",
  },
  {
    icon: Sparkles,
    title: "Batch Generation",
    description:
      "Generate up to 4 variations from a single prompt simultaneously, exploring different interpretations at once.",
    color: "from-yellow-500 to-amber-600",
    glow: "rgba(234, 179, 8, 0.3)",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/2 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[100px]" />
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-violet-500/30 text-sm text-violet-300 mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Everything you need</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Powerful Features,{" "}
            <span className="gradient-text">Zero Complexity</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A complete AI art studio packed into an elegant, easy-to-use interface.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group glass-card p-6 hover-card cursor-default gradient-border"
            >
              {/* Icon */}
              <div className="relative mb-4 w-fit">
                <div
                  className={`h-12 w-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <div
                  className="absolute inset-0 rounded-xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                  style={{ background: feature.glow }}
                />
              </div>

              <h3 className="text-base font-semibold font-display mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
