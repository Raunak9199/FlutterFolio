# Portfolio Application - Developer Guide

## Overview

This is a modern, full-stack portfolio application built with React, TypeScript, Express.js, and designed for showcasing developer projects, skills, and contact information. The application features a clean, responsive design with smooth scrolling navigation, dark/light theme support, and a professional layout optimized for both desktop and mobile devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: React Query (TanStack Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Validation**: Zod schemas shared between frontend and backend
- **Development**: Hot reload with Vite integration

### Key Design Decisions

**Monorepo Structure**: The application uses a monorepo approach with shared TypeScript types and schemas between client and server, reducing code duplication and ensuring type safety across the full stack.

**Component-Based UI**: Leverages shadcn/ui for consistent, accessible components with Radix UI primitives underneath, providing excellent accessibility and customization options.

**Type-Safe Database**: Drizzle ORM provides compile-time type safety for database operations while maintaining SQL-like syntax and performance.

## Key Components

### Database Schema (`shared/schema.ts`)
- **Projects Table**: Stores portfolio projects with tech stack, URLs, and metadata
- **Skills Table**: Categorized skill listings with optional icons
- **Contact Messages**: Form submissions from potential clients/employers
- Shared Zod validation schemas ensure consistent data validation

### Storage Layer (`server/storage.ts`)
- **IStorage Interface**: Abstraction for data persistence operations
- **MemStorage Implementation**: In-memory storage with sample data for development
- **Future PostgreSQL Support**: Interface designed for easy database integration

### Frontend Components
- **Navigation**: Responsive header with active section tracking and mobile-friendly design
- **Section Components**: Modular sections for home, about, projects, skills, and contact
- **Theme Provider**: Custom theme management with system preference detection
- **Responsive Design**: Mobile-first approach with bottom navigation for mobile devices

### API Layer
- **RESTful Endpoints**: `/api/projects`, `/api/skills`, `/api/contact`
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Request Logging**: Development-friendly request/response logging

## Data Flow

1. **Client Requests**: React components use React Query to fetch data from Express API endpoints
2. **Server Processing**: Express routes validate requests using Zod schemas and interact with storage layer
3. **Data Storage**: Storage interface abstracts database operations (currently in-memory, designed for PostgreSQL)
4. **Response Handling**: Type-safe responses ensure consistent data structures between frontend and backend

### Contact Form Flow
1. User fills out contact form with validation
2. React Hook Form validates using shared Zod schema
3. Successful validation triggers API call via React Query mutation
4. Server validates again and stores message
5. Success/error feedback displayed via toast notifications

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for modern React patterns
- **TypeScript**: Full type safety across the application
- **Express.js**: Minimal, flexible Node.js web framework
- **Drizzle ORM**: Type-safe database toolkit for TypeScript

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Unstyled, accessible UI primitives
- **Lucide React**: Consistent icon library
- **Fontsource**: Web font management

### Development Tools
- **Vite**: Fast build tool with HMR
- **ESBuild**: Fast JavaScript bundler for production
- **TSX**: TypeScript execution engine for development
- **Replit Integration**: Special plugins for Replit environment

### Database and Validation
- **@neondatabase/serverless**: Serverless PostgreSQL client
- **Zod**: TypeScript-first schema validation
- **Drizzle-Zod**: Integration between Drizzle ORM and Zod

## Deployment Strategy

### Development Environment
- **Local Development**: `npm run dev` starts both frontend and backend with hot reload
- **Database**: Currently uses in-memory storage with sample data
- **Type Checking**: `npm run check` for TypeScript validation
- **Database Migrations**: `npm run db:push` for schema changes

### Production Build
- **Frontend Build**: Vite builds optimized static assets to `dist/public`
- **Backend Build**: ESBuild bundles server code to `dist/index.js`
- **Single Command**: `npm run build` handles both frontend and backend
- **Production Server**: `npm start` serves the built application

### Environment Configuration
- **Database URL**: Required `DATABASE_URL` environment variable for PostgreSQL connection
- **Node Environment**: `NODE_ENV` controls development/production behavior
- **Replit Integration**: Special handling for Replit environment variables

### Future Database Integration
The application is designed to easily integrate with PostgreSQL:
1. Set `DATABASE_URL` environment variable
2. Run `npm run db:push` to create tables
3. Replace `MemStorage` with Drizzle database connection in `server/storage.ts`
4. The schema is already defined and migration-ready

### Mobile-First Responsive Design
- **Breakpoint Strategy**: Mobile-first with `md:` and `lg:` breakpoints
- **Navigation**: Desktop header navigation with mobile bottom tabs
- **Touch-Friendly**: Appropriate touch targets and gesture support
- **Performance**: Optimized images and lazy loading for mobile networks