# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Nano Banana is a Next.js-based landing page for an AI image editor that uses natural language prompts. It's built with modern React patterns, Tailwind CSS v4, and the shadcn/ui component library with a banana-themed design system.

## Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting (configured to ignore during builds)
pnpm lint
```

## Architecture & Structure

### Core Framework Configuration
- **Next.js 15.2.4** with App Router (`app/` directory)
- **TypeScript** with strict mode enabled
- **Tailwind CSS v4** with custom banana-themed color palette
- **React 19** with Suspense patterns for loading states

### Project Structure
```
app/                    # Next.js App Router pages
├── layout.tsx         # Root layout with fonts and analytics
├── page.tsx           # Home page composing all landing sections
└── globals.css        # Tailwind imports and custom CSS variables

components/            # React components organized by feature
├── ui/               # shadcn/ui components (auto-generated)
├── header.tsx        # Navigation header
├── hero.tsx          # Hero section with banana theming
├── editor-demo.tsx   # Interactive editor demonstration
├── features.tsx      # Feature highlights
├── showcase.tsx      # Image showcase
├── testimonials.tsx  # User testimonials
├── faq.tsx          # FAQ section
└── footer.tsx       # Site footer

lib/
└── utils.ts          # Utility functions (cn for class merging)

hooks/
├── use-mobile.ts     # Mobile breakpoint detection
└── use-toast.ts      # Toast notification system
```

### Component System
- **shadcn/ui configuration**: "new-york" style with Radix UI primitives
- **Design tokens**: Custom banana-themed color palette in CSS custom properties
- **Icons**: Lucide React library
- **Styling**: Tailwind CSS with `cn()` utility for conditional classes
- **Fonts**: Geist Sans and Geist Mono from Vercel

### Key Dependencies
- **UI Framework**: Extensive Radix UI component collection
- **Form handling**: React Hook Form with Zod validation
- **Animations**: Tailwind Animate CSS and Embla Carousel
- **Charts**: Recharts for data visualization
- **Theming**: next-themes for dark/light mode
- **Analytics**: Vercel Analytics integration

## Development Patterns

### Component Development
- Components use TypeScript with proper prop typing
- Layout components compose the main page structure in `app/page.tsx`
- UI components follow shadcn/ui patterns with Radix UI primitives
- Custom hooks are in `/hooks` directory for reusable logic

### Styling Approach
- Banana-themed color scheme with custom CSS variables in `:root`
- Tailwind CSS v4 with custom variants and utilities
- Class merging via `cn()` utility from `lib/utils.ts`
- Responsive design with mobile-first approach

### Configuration Notes
- Build configuration ignores ESLint and TypeScript errors (development-focused)
- Images are unoptimized for static export compatibility
- Path aliases use `@/*` pattern for clean imports
- PostCSS configured for Tailwind CSS processing

## Testing & Quality

No test framework is currently configured. When adding tests, consider:
- Jest + React Testing Library for component testing
- Playwright for e2e testing
- Update build configuration to re-enable type checking

## Deployment Considerations

- Configured for static export (`images.unoptimized: true`)
- Vercel Analytics already integrated
- Error handling disabled for builds (production should re-enable)
- Geist fonts and Vercel ecosystem optimized