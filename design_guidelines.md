# BlackMonkey STEM Education Website - Design Guidelines

## Design Approach

**Reference-Based with Custom Innovation**
Drawing inspiration from Linear's smooth, futuristic minimalism while injecting bold, experimental elements unique to STEM education. This creates a next-generation experience balancing sophisticated polish with playful, educational energy.

**Core Principles:**
- **Futuristic Minimalism:** Clean layouts with strategic neon accents and sci-fi aesthetics
- **Smooth Interactivity:** Every interaction feels buttery smooth and intentional
- **Educational Playfulness:** Gamified elements that make learning exciting
- **Bold Confidence:** Large typography, strong statements, unapologetic creativity

## Typography

**Font System:**
- **Primary:** Inter for clean, modern readability
- **Display:** Space Grotesk for bold, futuristic headlines with tech edge
- **Accent:** JetBrains Mono for course codes and technical details

**Hierarchy:**
- Hero Headlines: 6xl (96px), extra bold weight, tight letter spacing
- Section Headers: 4xl (60px), bold weight
- Course Names: 3xl (48px), semibold with distinctive styling
- Body Text: lg (18px), normal weight, line height 1.7
- Captions/Labels: base (16px), medium weight
- Course Codes: sm (14px), monospace, uppercase, tracked spacing

## Layout System

**Spacing Primitives:**
Tailwind units: 2, 4, 8, 12, 16, 24, 32
- Micro spacing: 2, 4 (gaps, padding within components)
- Component spacing: 8, 12, 16 (cards, buttons, form elements)
- Section spacing: 24, 32 (vertical rhythm between major sections)

**Container Strategy:**
- Full-width sections with inner max-w-7xl containers
- Hero: Full viewport with centered content max-w-5xl
- Content sections: max-w-6xl for multi-column layouts
- Text content: max-w-3xl for optimal reading

**Grid System:**
- Course cards: 3-column desktop, 2-column tablet, single column mobile
- Feature sections: 2-column splits for content/visual pairings
- Testimonials: 2-column grid with varied heights

## Component Library

### Navigation
Glassmorphism floating nav with backdrop-blur, thin bar (p-4 vertical, p-8 horizontal), logo left, menu center-right, CTA far right. Neon underline on hover with smooth transitions, semi-transparent on scroll.

### Hero Section
Full viewport (min-h-screen), centered content with 6xl headline, xl tagline, dual CTAs. Animated particle/circuit board background layer, faded "STEM" watermark behind content, animated scroll indicator at bottom.

### Course Cards
Rounded-2xl cards with subtle borders, course icon (120x120px), monospace course code, 2xl bold course name, lg tagline. Hover: lift effect, neon glow border, slight rotation.

### BlackMonkey Origin Story
Horizontal timeline or vertical story blocks with parallax "BLACKMONKEY" text, alternating image-left/text-right layout, progress indicator, playful monkey illustrations.

### Testimonials
Cards with circular photos (64px), lg-xl quotes with styled quotation marks, names below, star ratings. Carousel showing 3 at once on desktop with smooth transitions, neon accent on active testimonial.

### Why Choose Us
2x2 or 3x2 grid of stat cards with large animated number counters (5xl), icons above, descriptions below. Background geometric patterns, hover reveals additional animations.

### Gamified Lab Section
Split layout: left shows lab interface mockup, right lists features. Interactive elements with micro-animations, achievement badges, progress bars, level indicators. Prominent "Enter Lab" CTA.

### Footer
4-column layout: About, Courses, Resources, Connect. Newsletter signup inline form, social media icons with neon glow hover, legal links, animated floating particles background.

## Animations & Effects

**Strategic Implementation:**
- Scroll-triggered reveals with staggered children fade/slide
- Parallax layers moving at different speeds
- Hover microinteractions: lift, glow, 1.05x scale on cards/buttons
- Custom cursor: 32px circle with 4px dot, 0.15s lag, expands to 48px on hover
- Page transitions with smooth fades
- Number counters animating from 0 on scroll
- Neon pulse breathing effect (2-3s duration)

**Background Effects:**
Faded large-scale typography watermarks at 0.03-0.05 opacity, subtle gradient mesh, floating geometric shapes, circuit board patterns. All non-intrusive, enhancing depth.

## Images

**Hero:** No traditional image. Animated particle/circuit background with geometric shapes.

**Course Illustrations (each card):**
- Shunya: Paper circuit with glowing LED paths
- Chakra: Robot arm sketch
- Yantra: Connected IoT network diagram
- Ananta: Advanced sensor array
- Garuda: Drone with technical blueprint overlay

**Origin Story:** 3-4 illustrated scenes showing BlackMonkey's journey with playful character design.

**Testimonials:** Student/parent circular headshots (64px diameter).

**Lab Preview:** Gamified interface mockup showing progress, badges, interactive elements.

## Technical Notes

- 60fps animations with ease-out/ease-in-out easing
- Responsive: mobile (default), tablet (md: 768px), desktop (lg: 1024px)
- Touch targets minimum 44px
- Respect prefers-reduced-motion
- Progressive animation loading