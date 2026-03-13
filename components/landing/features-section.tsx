"use client";

import { motion } from "framer-motion";
import { Wand2, CalendarClock, Share2, Layers } from "lucide-react";

const features = [
  {
    icon: <Wand2 className="h-6 w-6 text-indigo-500" />,
    title: "AI Video Generation",
    description: "Turn text prompts or blog posts into highly engaging short videos with AI voiceovers, captions, and b-roll footage.",
  },
  {
    icon: <CalendarClock className="h-6 w-6 text-purple-500" />,
    title: "Smart Auto-Scheduler",
    description: "Set your delivery schedule once and let our engine automatically publish your generated videos at peak engagement times.",
  },
  {
    icon: <Share2 className="h-6 w-6 text-pink-500" />,
    title: "Omnichannel Publishing",
    description: "Publish natively to YouTube Shorts, Instagram Reels, TikTok, and directly to your marketing email lists simultaneously.",
  },
  {
    icon: <Layers className="h-6 w-6 text-amber-500" />,
    title: "Brand Customization",
    description: "Train our AI on your brand guidelines. Maintain consistent colors, fonts, and tone across every single video.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 relative z-10 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Everything you need to <span className="text-gradient">go viral</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stop spending hours editing videos. ClipPilot handles the entire process from ideation to publishing.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group p-8 rounded-2xl border border-border/50 bg-card hover:border-primary/50 transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-muted group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
