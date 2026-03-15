"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth, UserButton } from "@clerk/nextjs";

export function Navbar() {
  const { isSignedIn } = useAuth();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between px-6 border-b border-border/40 bg-background/60 backdrop-blur-md"
    >
      <Link href="/" className="flex items-center gap-2">
        <div className="flex bg-primary text-primary-foreground p-1.5 rounded-lg">
          <Play size={20} className="fill-current" />
        </div>
        <span className="text-lg font-semibold tracking-tight">ClipPilot</span>
      </Link>

      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
        <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
        <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
        <Link href="#about" className="hover:text-foreground transition-colors">About</Link>
      </nav>

      <div className="flex items-center gap-4">
        {!isSignedIn ? (
          <>
            <Link href="/sign-in" className="text-sm font-medium hover:text-foreground transition-colors hidden sm:block">
              Log in
            </Link>
            <Link
              href="/sign-up"
              className="relative inline-flex h-9 items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
            >
              Get Started
            </Link>
          </>
        ) : (
          <>
            <Link href="/dashboard" className="text-sm font-medium hover:text-foreground transition-colors hidden sm:block mr-2">
              Dashboard
            </Link>
            <UserButton />
          </>
        )}
      </div>
    </motion.header>
  );
}
