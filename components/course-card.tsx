"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Course } from "@/lib/course-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CourseCardProps {
  course: Course;
  index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{
        y: -10,
        rotateY: 5,
        rotateX: -5,
      }}
      className="group"
    >
      <div
        className="rounded-2xl border border-card-border bg-card p-8 h-full flex flex-col transition-all duration-300 hover:neon-glow-purple hover:border-neon-purple/50"
        data-testid={`card-course-${course.id}`}
      >
        {/* Course Image */}
        <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden bg-background">
          <Image
            src={course.image}
            alt={course.name}
            fill
            className="object-contain p-4 group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        {/* Course Code */}
        <div className="mb-4">
          <code className="font-mono text-sm text-neon-cyan uppercase tracking-wider">
            {course.code}
          </code>
        </div>

        {/* Course Name */}
        <h3 className="font-display text-3xl font-semibold mb-2 text-foreground">
          {course.name}
        </h3>

        {/* Tagline */}
        <p className="text-lg text-muted-foreground mb-4">{course.tagline}</p>

        {/* Description */}
        <p className="text-base text-muted-foreground/80 mb-6 flex-grow">
          {course.description}
        </p>

        {/* Meta Info */}
        <div className="flex items-center gap-3 mb-4">
          <Badge 
            variant="outline" 
            className="border-neon-purple/50 text-neon-purple"
            data-testid={`text-course-level-${course.id}`}
          >
            {course.level}
          </Badge>
          <span 
            className="text-sm text-muted-foreground"
            data-testid={`text-course-duration-${course.id}`}
          >
            {course.duration}
          </span>
        </div>

        {/* Topics */}
        <div className="flex flex-wrap gap-2 mb-6">
          {course.topics.slice(0, 3).map((topic, index) => (
            <Badge
              key={topic}
              variant="secondary"
              className="text-xs"
              data-testid={`text-course-topic-${course.id}-${topic.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {topic}
            </Badge>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          className="w-full bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 border border-neon-purple/50 hover:from-neon-purple/30 hover:to-neon-cyan/30"
          data-testid={`button-course-view-curriculum-${course.id}`}
        >
          View Curriculum
        </Button>
      </div>
    </motion.div>
  );
}
