# Overview

This is a full-stack HTML5 games platform called "Penguin Empire" built with React, TypeScript, Express.js, and PostgreSQL. The application serves as a game portal where users can browse, search, and play HTML5 games embedded from external sources. The platform features a modern UI with Arctic/penguin theming, categorized games, search functionality, and a responsive design.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom Arctic/gaming theme and CSS variables for theming
- **Build Tool**: Vite with ESM modules and hot module replacement

## Backend Architecture
- **Server**: Express.js with TypeScript running in ESM mode
- **API Design**: RESTful API endpoints for game operations (CRUD, search, filtering)
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot reload with tsx for TypeScript execution
- **Storage**: In-memory storage implementation with interface for future database integration

## Data Storage
- **Database**: PostgreSQL configured via Drizzle ORM
- **Schema**: Single `games` table with fields for title, description, category, URLs, ratings, and metadata
- **Migration**: Drizzle Kit for schema migrations with PostgreSQL dialect
- **Connection**: Neon Database serverless PostgreSQL integration
- **Current Implementation**: Memory-based storage with mock data for development

## Component Architecture
- **Layout**: Header with navigation, hero section, category filters, featured games, and comprehensive game listing
- **Modal System**: Game modal for embedded iframe gameplay
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Animation**: CSS animations for snowfall effects and hover interactions
- **Search & Filter**: Real-time search with category-based filtering

## External Dependencies
- **Game Sources**: HTML5 games embedded from gamemonetize.co via iframe
- **Images**: Unsplash for game thumbnails and mascot images
- **Icons**: Font Awesome for UI icons and category representations
- **Fonts**: Google Fonts (Open Sans, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Database**: Neon Database for PostgreSQL hosting
- **Deployment**: Replit-optimized with development banner integration