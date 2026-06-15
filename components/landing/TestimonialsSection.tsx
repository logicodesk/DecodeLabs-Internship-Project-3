"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Brush, Gamepad2, Megaphone, Monitor } from "lucide-react";

const useCases = [
  {
    title: "Concept Art",
    detail: "Generate visual directions for characters, environments, props, and mood boards.",
    icon: Brush,
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Game Ideas",
    detail: "Explore creature designs, locations, item art, and world-building references.",
    icon: Gamepad2,
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Marketing Visuals",
    detail: "Create social graphics, campaign concepts, thumbnails, and launch imagery.",
    icon: Megaphone,
    color: "from-pink-500 to-rose-600",
  },
  {
    title: "Product Mockups",
    detail: "Draft hero visuals, presentation images, and design inspiration for interfaces.",
    icon: Monitor,
    color: "from-emerald-500 to-teal-600",
  },
];

function UseCaseCard({ item }: { item: typeof useCases[0] }) {
  return (
    <div className="glass-card p-6 hover-card gradient-border">
      <div
        className={`h-12 w-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg mb-4`}
      >
        <item.icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="text-base font-semibold font-display mb-2">{item.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/30 text-sm text-emerald-300 mb-6">
            <BadgeCheck className="h-4 w-4" />
            <span>Real app capabilities</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Built for{" "}
            <span className="gradient-text">Creative Workflows</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            These are the workflows supported by the current product: prompt generation, image creation, history, favorites, and downloads.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {useCases.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <UseCaseCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
