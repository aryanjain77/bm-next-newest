"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Lightbulb, Users, Rocket, Target } from "lucide-react";

const storySteps = [
  {
    icon: Lightbulb,
    title: "The Spark",
    description:
      "Founded by passionate educators who saw the gap in practical STEM education. We believe hands-on learning ignites true understanding.",
  },
  {
    icon: Users,
    title: "Building Community",
    description:
      "Started with 20 students in a small workshop. Today, we've empowered over 2,500 young innovators across the country.",
  },
  {
    icon: Rocket,
    title: "Innovation First",
    description:
      "Developed unique curriculum combining electronics, robotics, and IoT. Our students don't just learn—they create real projects.",
  },
  {
    icon: Target,
    title: "Mission Driven",
    description:
      "To democratize STEM education and inspire the next generation of engineers, scientists, and innovators who will shape our future.",
  },
];

export function OriginStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      ref={containerRef}
      id="about"
      className="py-24 relative overflow-hidden"
      data-testid="section-origin-story"
    >
      {/* Parallax Background Text */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="font-display font-black text-[10rem] md:text-[15rem] text-foreground opacity-[0.02] select-none whitespace-nowrap">
          BLACKMONKEY
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From a small idea to a movement empowering thousands
          </p>
        </motion.div>

        <div className="space-y-16">
          {storySteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-8 items-center`}
            >
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 border border-neon-purple/30 flex items-center justify-center neon-glow-purple">
                  <step.icon className="w-12 h-12 text-neon-purple" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
                  {step.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
