"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Is ArtificAI really free to use?",
    answer:
      "Yes! The Free tier gives you 50 image generations per month at no cost, powered by Pollinations AI which is completely free to use. No credit card required to sign up.",
  },
  {
    question: "What AI model powers the image generation?",
    answer:
      "We primarily use the Flux model via Pollinations AI, which is one of the most capable open-source image generation models. Our architecture also supports OpenAI, Stability AI, and Replicate for future upgrades.",
  },
  {
    question: "How does the Prompt Enhancer work?",
    answer:
      "Our AI Prompt Enhancer uses Mistral LLM to transform your simple description into a rich, detailed prompt filled with artistic style descriptors, quality modifiers, and mood indicators — dramatically improving generation quality.",
  },
  {
    question: "Can I use the generated images commercially?",
    answer:
      "Images generated via Pollinations AI on the free tier can be used for personal and commercial projects. Always review the specific terms of any AI model provider when using images commercially.",
  },
  {
    question: "What resolutions and formats are supported?",
    answer:
      "We support 5 resolutions: 512×512, 768×768, 1024×1024, 1024×1536 (portrait), and 1536×1024 (landscape). All images are delivered as high-quality PNG files.",
  },
  {
    question: "Is my generation history private?",
    answer:
      "Absolutely. All your generations are private to your account, protected by Clerk authentication. Only you can see and manage your history and favorites.",
  },
  {
    question: "Can I generate multiple images at once?",
    answer:
      "Yes! With batch generation, you can create 1, 2, or 4 images from a single prompt simultaneously. Each image gets a different random seed, giving you multiple creative variations to choose from.",
  },
  {
    question: "How do I deploy ArtificAI on my own infrastructure?",
    answer:
      "The app is built with Next.js and can be deployed to Vercel with a single click. You'll need a PostgreSQL database (we recommend Neon.tech) and a Clerk account for authentication. See DEPLOYMENT.md for full instructions.",
  },
];

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="glass-card overflow-hidden gradient-border">
      <button
        suppressHydrationWarning
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-white/3 transition-colors"
      >
        <span className="font-medium text-foreground">{faq.question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform duration-300",
            isOpen ? "rotate-180" : ""
          )}
        />
      </button>

      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-white/5 pt-4">
          {faq.answer}
        </div>
      </motion.div>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-sm text-muted-foreground mb-6">
            <HelpCircle className="h-4 w-4" />
            <span>Got questions?</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about ArtificAI.
          </p>
        </motion.div>

        {/* FAQ Grid */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
