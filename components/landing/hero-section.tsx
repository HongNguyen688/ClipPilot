"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative px-6 pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center text-center">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl aspect-square bg-gradient-glow opacity-60 dark:opacity-40 animate-pulse pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-10 flex items-center gap-2 rounded-full border border-border/50 bg-background/50 backdrop-blur px-3 py-1 mb-6 text-sm font-medium"
      >
        <Sparkles size={16} className="text-indigo-500" />
        <span>ClipPilot AI 2.0 is now live</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10 max-w-4xl text-5xl md:text-7xl font-bold tracking-tight mb-6"
      >
        Automate Your <br className="hidden md:block" />
        <span className="text-gradient">Viral Short Videos</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative z-10 max-w-2xl text-lg md:text-xl text-muted-foreground mb-10"
      >
        Generate, schedule, and post AI-crafted short videos across YouTube, Instagram, TikTok, and Email in seconds. Put your SaaS growth on autopilot.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="relative z-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
      >
        <Link
          href="/sign-up"
          className="flex items-center gap-2 h-12 rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
        >
          Start Generating for Free
          <ArrowRight size={18} />
        </Link>
        <Link
          href="/demo"
          className="flex items-center justify-center gap-2 h-12 rounded-full border border-border bg-background px-8 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground w-full sm:w-auto"
        >
          View Demo
        </Link>
      </motion.div>

      {/* Hero Image Mockup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="relative z-10 w-full max-w-5xl mt-20 rounded-2xl border border-border/50 bg-card/40 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 overflow-hidden"
      >
        <div className="flex items-center border-b border-border/50 px-4 py-3 bg-card/80">
          <div className="flex gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-amber-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>
        </div>
        <div className="aspect-video bg-card/30 p-8 flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full h-full">
            <div className="col-span-1 border border-border/50 rounded-xl bg-background/50 animate-pulse"></div>
            <div className="col-span-1 md:col-span-2 border border-border/50 rounded-xl bg-background/50 flex flex-col p-6 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]">
              <div className="h-4 w-1/3 bg-muted rounded-full mb-4 animate-pulse"></div>
              <div className="h-8 w-1/2 bg-muted rounded-lg mb-8 animate-pulse"></div>
              <div className="flex-1 w-full bg-muted/50 rounded-lg animate-pulse"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
