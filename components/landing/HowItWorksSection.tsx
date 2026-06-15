"use client";

import { motion } from "framer-motion";
import { PenLine, Wand2, ImageIcon, ArrowRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: PenLine,
    title: "Describe Your Vision",
    description:
      "Type a simple description of what you want to create. Don't worry about being technical — natural language works perfectly.",
    example: '"A dragon flying over a moonlit castle"',
    color: "from-violet-500 to-purple-600",
  },
  {
    step: "02",
    icon: Wand2,
    title: "Enhance with AI",
    description:
      "Hit Enhance Prompt to let our AI transform your idea into a rich, detailed prompt that produces professional-grade results.",
    example: '"A majestic fire-breathing dragon soaring above an ancient moonlit castle, cinematic lighting, fantasy art, 8k detail..."',
    color: "from-cyan-500 to-blue-600",
  },
  {
    step: "03",
    icon: ImageIcon,
    title: "Generate & Download",
    description:
      "Click Generate and watch your artwork come to life in seconds. Download, favorite, or share your creations instantly.",
    example: "✨ Your stunning AI artwork is ready!",
    color: "from-emerald-500 to-teal-600",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/5 rounded-full blur-[120px]" />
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/30 text-sm text-cyan-300 mb-6">
            <span>3 simple steps</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Create Art in{" "}
            <span className="gradient-text">Minutes, Not Hours</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our streamlined workflow takes you from idea to stunning artwork in three effortless steps.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto relative">
          {/* Connector lines */}
          <div className="hidden md:block absolute top-16 left-[33%] right-[33%] h-px bg-gradient-to-r from-violet-500/50 to-cyan-500/50" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative"
            >
              {/* Card */}
              <div className="glass-card p-6 h-full hover-card group gradient-border">
                {/* Step Number + Icon */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div
                      className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <step.icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background border border-border flex items-center justify-center">
                      <span className="text-xs font-bold text-muted-foreground">{step.step}</span>
                    </div>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="md:hidden flex items-center mt-4 text-muted-foreground">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-semibold font-display mb-2 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {step.description}
                </p>

                {/* Example */}
                <div className="glass rounded-lg p-3 border border-white/5">
                  <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                    {step.example}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
