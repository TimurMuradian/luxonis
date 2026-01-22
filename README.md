Luxonis OAK-4 D - AI Vision Platform Landing Page


Tech Stack


Framework: Next.js 16+

Language: TypeScript

Styling: Tailwind CSS v4 & shadcn/ui

Animations: Framer Motion

Carousel: Embla Carousel

Forms: React Hook Form with Zod validation

State Management: React Context API + LocalStorage persistence


Features & Implementation


Architecture

The page is organized into a modular structure for maintainability:

Header & Footer: Global navigation and brand presence.

Hero Section: High-impact video background with staggered text entrance.

Where To Use: Interactive list of areas of product application.

Key Features: Interactive carousel synced with video playback and typing effects.

Technical Specifications: A variant-based comparison system (Auto/Fixed/Wide) with a deep-zoom image gallery.

Getting Started: Scroll-linked "card stacking" animation using useScroll and useTransform.

Why Choosing: Animated headline and cards with key product benefits.

Order Form: A robust checkout simulation with real-time validation (Zod) and variant-aware pricing.


Performance & Optimization Notes

React Compiler

Please note that manual memoization (useMemo, useCallback) has been intentionally omitted in several places. This project is built using the latest React version with the React Compiler (React Forget), which automatically optimizes re-renders.

Note: While the compiler handles most cases, manual memoization can be added if specific edge-case performance bottlenecks are identified.

Future Improvements

Library Overhead: To achieve even higher performance scores, complex effects (like scroll-driven animations) and carousels could be rewritten in "vanilla" JS/CSS rather than using Framer Motion or Embla. However, the current approach was chosen to ensure rapid development and high-quality UI/UX.

Image/Video Optimization: Further optimization of assets (bitrate tuning for 4K video, AVIF conversion) and more aggressive code-splitting for below-the-fold sections are possible given additional development time.