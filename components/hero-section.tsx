"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ParticleBackground } from "./particle-background";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-hero">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Large Background Text Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <motion.div
          className="font-display font-black text-[15rem] md:text-[20rem] text-foreground opacity-[0.03] select-none"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.03 }}
          transition={{ duration: 1.5 }}
        >
          STEM
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan animate-neon-pulse">
              Build The Future
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform curiosity into innovation through hands-on STEM education.
            From paper circuits to autonomous drones, your journey starts here.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-neon-purple to-neon-cyan text-white font-semibold text-lg px-8 neon-glow-purple min-w-[200px]"
              data-testid="button-hero-explore-courses"
            >
              Explore Courses
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10 font-semibold text-lg px-8 min-w-[200px]"
              data-testid="button-hero-watch-demo"
            >
              Watch Demo
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center cursor-pointer"
          data-testid="button-scroll-indicator"
        >
          <span className="text-sm text-muted-foreground mb-2">Scroll to explore</span>
          <ChevronDown className="w-6 h-6 text-neon-cyan" />
        </motion.div>
      </motion.div>
    </section>
  );
}
