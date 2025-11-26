import { CustomCursor } from "@/components/custom-cursor";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { CoursesSection } from "@/components/courses-section";
import { OriginStory } from "@/components/origin-story";
import { TestimonialsSection } from "@/components/testimonials-section";
import { StatsSection } from "@/components/stats-section";
import { LabPreview } from "@/components/lab-preview";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <CustomCursor />
      <Navigation />
      <HeroSection />
      <CoursesSection />
      <OriginStory />
      <TestimonialsSection />
      <StatsSection />
      <LabPreview />
      <Footer />
    </main>
  );
}
