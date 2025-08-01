# Computer Networks Learning Platform

## Overview

This is a premium-quality React-based educational web application for Sri Shanmugha Institute of Engineering and Technology's Computer Networks course. The platform features a modern, glassmorphism-inspired design with comprehensive learning resources, AI-powered tutoring capabilities, and interactive course content management. Built with React, TypeScript, and modern web technologies, it provides students with an engaging and feature-rich learning experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with custom glassmorphism design system and CSS variables for theming
- **Component Library**: Radix UI primitives with shadcn/ui components for consistent, accessible UI elements
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth transitions and interactive animations
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for REST API endpoints
- **Language**: TypeScript with ESM modules for modern JavaScript features
- **Database Layer**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Session Management**: In-memory storage with extensible interface for future database integration
- **Development**: Hot module replacement and development middleware integration

### Design System
- **Visual Style**: Glassmorphism and neumorphism card designs with soft shadows and transparency effects
- **Typography**: Inter, Poppins, and Sora fonts for premium aesthetics
- **Color Scheme**: Blue-violet and cyan-lime gradients with CSS custom properties for theme switching
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Component Structure**: Modular section-based components for maintainable code organization

### Key Features Architecture
- **AI Chatbot**: Multi-language support (English, Telugu, Malayalam) with floating interface
- **Theme System**: Light/dark mode with persistent storage and system preference detection
- **Interactive Elements**: Hover effects, smooth transitions, and micro-interactions throughout
- **Content Organization**: Structured course units with downloadable resources and feedback systems

## External Dependencies

### Core Technologies
- **React Ecosystem**: React 18, React DOM, React Hook Form with validation
- **Database**: Neon Database (PostgreSQL) with Drizzle ORM for type-safe queries
- **UI Components**: Comprehensive Radix UI component collection for accessibility
- **Animation**: Framer Motion for advanced animations and gestures
- **Development**: Vite with React plugin and TypeScript support

### Styling and Design
- **CSS Framework**: Tailwind CSS with PostCSS and Autoprefixer
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts integration (Inter, Poppins, Sora)
- **Utilities**: Class Variance Authority and clsx for dynamic styling

### Development Tools
- **Type Safety**: TypeScript with strict configuration and path mapping
- **Build Process**: ESBuild for production bundling and optimization
- **Development**: TSX for TypeScript execution and hot reloading
- **Database Migrations**: Drizzle Kit for schema management and migrations

### Platform Integration
- **Deployment**: Replit-optimized with development banner and error overlay
- **Environment**: Node.js with Express static file serving and middleware
- **Session Storage**: PostgreSQL-compatible session store with connect-pg-simple