"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Trophy,
  Target,
  Zap,
  Star,
  CheckCircle2,
  Code,
} from "lucide-react";

const labFeatures = [
  {
    icon: Trophy,
    title: "Achievement System",
    description: "Earn badges and unlock new challenges as you progress",
  },
  {
    icon: Target,
    title: "Guided Projects",
    description: "Step-by-step tutorials with real-time feedback",
  },
  {
    icon: Zap,
    title: "Interactive Simulator",
    description: "Test your circuits virtually before building",
  },
  {
    icon: Star,
    title: "Leaderboard",
    description: "Compete with peers and showcase your skills",
  },
];

export function LabPreview() {
  return (
    <section id="lab" className="py-24 relative overflow-hidden" data-testid="section-lab-preview">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-cyan/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-purple to-neon-cyan">
              The Gamified Lab
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learning through play, building through challenges
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Lab Interface Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="rounded-2xl border border-card-border bg-card p-8 neon-glow-purple/20">
              <div className="space-y-6">
                {/* Level Progress */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-sm text-neon-cyan">
                      LEVEL 7
                    </span>
                    <span className="text-sm text-muted-foreground">
                      850 / 1000 XP
                    </span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>

                {/* Current Challenge */}
                <div className="bg-background/50 rounded-lg p-4 border border-card-border">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded bg-neon-purple/20 flex items-center justify-center flex-shrink-0">
                      <Code className="w-5 h-5 text-neon-purple" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">
                        Challenge: LED Matrix
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Create a scrolling text display
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          +150 XP
                        </Badge>
                        <Badge
                          variant="outline"
                          className="text-xs border-neon-cyan/50 text-neon-cyan"
                        >
                          2 Badges
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-neon-purple" />
                    Recent Achievements
                  </h4>
                  <div className="grid grid-cols-4 gap-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="aspect-square rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 border border-neon-purple/30 flex items-center justify-center"
                      >
                        <Star className="w-6 h-6 text-neon-cyan" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-card-border">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-neon-purple">
                      24
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Projects
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-neon-cyan">12</div>
                    <div className="text-xs text-muted-foreground">Badges</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-neon-pink">
                      #23
                    </div>
                    <div className="text-xs text-muted-foreground">Rank</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 space-y-8"
          >
            {labFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 border border-neon-purple/30 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-neon-purple" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}

            <Button
              size="lg"
              className="bg-gradient-to-r from-neon-purple to-neon-cyan text-white font-semibold neon-glow-purple w-full sm:w-auto mt-8"
              data-testid="button-lab-enter"
            >
              Enter Lab
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
