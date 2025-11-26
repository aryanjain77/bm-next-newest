# BlackMonkey STEM Education Website - Design Guidelines (Next.js)

## Design Approach

**Reference-Based with Custom Innovation**
Drawing inspiration from Linear's smooth, futuristic minimalism while injecting bold, experimental elements unique to STEM education. This creates a next-generation experience balancing sophisticated polish with playful, educational energy.

**Core Principles:**
- **Futuristic Minimalism:** Clean layouts with strategic neon accents and sci-fi aesthetics
- **Smooth Interactivity:** Every interaction feels buttery smooth and intentional
- **Educational Playfulness:** Gamified elements that make learning exciting
- **Bold Confidence:** Large typography, strong statements, unapologetic creativity

## Typography

**Font System (Next.js):**
- **Primary:** Inter (var(--font-inter)) for clean, modern readability
- **Display:** Space Grotesk (var(--font-space-grotesk)) for bold, futuristic headlines
- **Accent:** JetBrains Mono (var(--font-jetbrains-mono)) for course codes

**Hierarchy:**
- Hero Headlines: text-6xl (96px), font-display, font-extrabold, tracking-tight
- Section Headers: text-4xl (60px), font-display, font-bold
- Course Names: text-3xl (48px), font-display, font-semibold
- Body Text: text-lg (18px), font-sans, leading-relaxed
- Captions/Labels: text-base (16px), font-sans, font-medium
- Course Codes: text-sm (14px), font-mono, uppercase, tracking-wider

## Layout System

**Spacing Primitives:**
Tailwind units: 2, 4, 8, 12, 16, 24, 32
- Micro: gap-2, p-4
- Component: gap-8, p-12, p-16
- Section: space-y-24, space-y-32

**Container Strategy:**
- Full-width sections with inner max-w-7xl mx-auto px-4
- Hero: min-h-screen with max-w-5xl
- Content: max-w-6xl for multi-column
- Text: max-w-3xl for reading

**Grid System:**
- Courses: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Features: grid-cols-1 md:grid-cols-2
- Testimonials: grid-cols-1 md:grid-cols-2

## Color Palette (Dark Theme)

**Background:** 
- Primary: bg-background (hsl(240 10% 6%))
- Card: bg-card (hsl(240 8% 8%))

**Neon Accents:**
- Cyan: hsl(180 100% 50%) - for hover states, highlights
- Purple: hsl(280 85% 55%) - primary brand color
- Pink: hsl(320 100% 60%) - accent elements

**Text:**
- Primary: text-foreground (96% lightness)
- Secondary: text-muted-foreground (65% lightness)

## Component Library

### Navigation (Glassmorphism)
```tsx
className="fixed top-0 w-full z-50 glass"
- backdrop-blur-md
- bg-black/30
- border-b border-white/10
- Neon underline: after:bg-neon-purple
```

### Hero Section
```tsx
className="min-h-screen relative overflow-hidden"
- Particle background layer (Framer Motion)
- Large watermark text: text-[20rem] opacity-5
- Scroll indicator: animate-bounce
```

### Course Cards
```tsx
className="rounded-2xl border border-card-border bg-card p-8"
- hover:scale-105 transition-transform
- hover:neon-glow-purple
- Course icon: w-30 h-30
- Course code: font-mono text-sm
```

### Origin Story
```tsx
- Parallax scrolling (useScroll from framer-motion)
- alternating: flex-row vs flex-row-reverse
- Large background text with parallax
```

### Testimonials
```tsx
- Swiper carousel: 3 slides visible on desktop
- Avatar: w-16 h-16 rounded-full
- Quote: text-xl with custom quotation marks
```

### Stats Section
```tsx
- React CountUp for animated numbers
- text-5xl font-display font-bold
- Grid layout with icons
```

### Lab Preview
```tsx
- Split: grid grid-cols-1 lg:grid-cols-2
- Interactive mockup on left
- Feature list on right
```

### Footer
```tsx
- grid-cols-1 md:grid-cols-4
- Newsletter: Input + Button inline
- Social icons with neon hover
```

## Animations (Framer Motion + Intersection Observer)

**Scroll-triggered reveals:**
```tsx
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const [ref, inView] = useInView({ triggerOnce: true })
<motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} />
```

**Parallax:**
```tsx
import { useScroll, useTransform } from "framer-motion"
const { scrollY } = useScroll()
const y = useTransform(scrollY, [0, 1000], [0, -200])
<motion.div style={{ y }} />
```

**Custom Cursor:**
```tsx
- Track mouse position with useState
- Outer circle: 32px, border-2, follow with delay
- Inner dot: 4px, bg-white, no delay
- Expand to 48px on hover over interactive elements
```

## Course Illustrations (Generated)

Import paths (use @assets alias):
```tsx
import shunyaImg from '@assets/generated_images/shunya_glowing_circuit_diagram.png'
import chakraImg from '@assets/generated_images/chakra_robot_arm_blueprint.png'
import yantraImg from '@assets/generated_images/yantra_iot_network_diagram.png'
import anantaImg from '@assets/generated_images/ananta_sensor_array_system.png'
import garudaImg from '@assets/generated_images/garuda_drone_technical_blueprint.png'
```

## Technical Implementation Notes

**Next.js Specific:**
- All components are Server Components by default
- Add "use client" only when using:
  - useState, useEffect, useRef
  - Event handlers (onClick, onChange)
  - Framer Motion components
  - React Intersection Observer
- Image optimization: use next/image for best performance
- Font optimization: configured in app/layout.tsx

**Performance:**
- Lazy load components below fold
- Use next/dynamic for heavy components
- Respect prefers-reduced-motion
- Target 60fps for all animations

**Accessibility:**
- All interactive elements: min touch target 44px
- Proper ARIA labels
- Keyboard navigation support
- Focus visible states

## Responsive Breakpoints
- Mobile: default (< 768px)
- Tablet: md (768px+)
- Desktop: lg (1024px+)
