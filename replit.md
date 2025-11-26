# BlackMonkey STEM Education Website

## Overview

BlackMonkey is a modern STEM education platform offering hands-on courses in robotics, electronics, IoT, and advanced technology. The website is built with Next.js 14 using the App Router, featuring a futuristic dark-themed design inspired by Linear's minimalist aesthetic with bold neon accents. The platform showcases progressive learning paths from beginner-friendly paper circuits to advanced autonomous drone systems, emphasizing interactive, playful educational experiences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Framework
- **Next.js 14** with App Router and React Server Components (RSC)
- **TypeScript** for type safety across the entire codebase
- **Tailwind CSS** for utility-first styling with custom design system
- **Framer Motion** for smooth animations and interactive elements

### Design System
- **Component Library**: Radix UI primitives with shadcn/ui styling patterns
- **Typography**: Three-font system - Inter (body), Space Grotesk (headings), JetBrains Mono (code)
- **Theme**: Dark mode by default with futuristic neon color palette (purple, cyan, pink gradients)
- **Custom Effects**: Particle backgrounds, custom cursor, neon glow effects, smooth scroll animations
- **Responsive**: Mobile-first approach with breakpoint-based layouts

### UI Component Architecture
- **shadcn/ui components**: Extensive component library for buttons, cards, forms, dialogs, toasts, etc.
- **Custom components**: Course cards, hero section, navigation, testimonials carousel, stats counter
- **Animation strategy**: View-triggered animations using Framer Motion's `whileInView` for scroll-based reveals
- **Accessibility**: Reduced motion support, semantic HTML, ARIA labels throughout

### State Management
- **React Query** (@tanstack/react-query) for server state management
- **React Hook Form** with Zod validation for form handling
- Local state with React hooks for UI interactions

### Data Layer
- **Static course data** stored in `/lib/course-data.ts`
- Course structure includes: name, code, tagline, description, image, level, duration, topics
- Images imported from `attached_assets/generated_images/`

### API Routes
- **Newsletter API** (`/api/newsletter/route.ts`): Handles email subscriptions with Zod validation
- RESTful pattern with POST endpoint returning JSON responses
- Error handling with appropriate HTTP status codes

### Performance Optimizations
- Next.js Image component for optimized image loading
- Package import optimization for lucide-react and Radix UI icons
- Static asset alias configuration (`@assets` → `attached_assets`)
- Font optimization with `next/font/google` and variable fonts

### Form Handling
- **React Hook Form** for form state management
- **Zod** for runtime schema validation
- **@hookform/resolvers** for integrating Zod with React Hook Form
- Toast notifications for user feedback

### Third-Party Integrations
- **Swiper.js** (via embla-carousel-react) for testimonials carousel
- **react-countup** for animated statistics
- **date-fns** for date manipulation (likely for future features)

## External Dependencies

### UI Framework & Styling
- **Next.js** - React framework with App Router and SSR/SSG capabilities
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible component primitives (accordion, dialog, dropdown, popover, tabs, toast, etc.)
- **Framer Motion** - Animation library for smooth interactions
- **class-variance-authority** & **clsx** - Utility for component variant styling

### Data & Forms
- **Drizzle ORM** - TypeScript ORM (configured but not actively used with database)
- **@neondatabase/serverless** - Neon Postgres serverless driver (installed but database not implemented)
- **Zod** - Schema validation library
- **drizzle-zod** - Integration between Drizzle and Zod
- **React Hook Form** - Form state management
- **@hookform/resolvers** - Validation resolver for React Hook Form

### Additional Libraries
- **embla-carousel-react** - Carousel/slider component
- **react-countup** - Animated number counter
- **cmdk** - Command menu component
- **input-otp** - OTP input component
- **vaul** - Drawer component
- **recharts** - Charting library (installed but not actively used)

### Development Tools
- **TypeScript** - Type checking
- **ESLint** - Code linting (Next.js config)
- **PostCSS** - CSS processing with autoprefixer

### Notes
- Database layer (Drizzle + Neon) is configured but not currently utilized
- The application is primarily static with API routes for newsletter functionality
- Future implementation may include database integration for user management, course enrollment, or progress tracking