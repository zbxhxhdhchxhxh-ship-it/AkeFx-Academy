# EDU.AI Training Center

## Overview

EDU.AI is a modern educational platform for a training center, featuring a public-facing website with course information, mentors, news, and enrollment functionality, along with a comprehensive admin panel for content management. The application supports multi-language localization (Uzbek, Russian, English) and includes both light and dark themes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React Context for UI state (language, auth)
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and scroll effects
- **Carousel**: Embla Carousel with autoplay plugin
- **Build Tool**: Vite with React plugin

The frontend follows a component-based architecture with:
- Reusable UI components in `client/src/components/ui/` (shadcn/ui)
- Custom components in `client/src/components/`
- Page components in `client/src/pages/`
- Custom hooks in `client/src/hooks/`
- Utility functions and translations in `client/src/lib/`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod validation
- **Session Management**: express-session with connect-pg-simple for PostgreSQL session storage
- **Authentication**: Dual auth system - Replit Auth (OpenID Connect) for user authentication and simple password-based auth for admin panel

Key backend files:
- `server/index.ts` - Express app setup and middleware
- `server/routes.ts` - API route handlers
- `server/storage.ts` - Database operations interface
- `server/db.ts` - Database connection setup

### Data Layer
- **Schema Definition**: Drizzle ORM schemas in `shared/schema.ts`
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Migrations**: Drizzle Kit with `db:push` command

Database tables include:
- `banners` - Hero carousel images
- `news` - News articles with optional media
- `partners` - Partner company logos
- `mentors` - Instructor profiles with ratings
- `mentor_ratings` - User ratings for mentors
- `branches` - Physical location information
- `socials` - Social media links
- `content_blocks` - CMS-style content blocks
- `enrollments` - Course enrollment applications
- `users` and `sessions` - Authentication tables (required for Replit Auth)

### Shared Code
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts` - Database schemas and insert types
- `routes.ts` - API route definitions with input/output schemas
- `models/auth.ts` - User and session schemas for authentication

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and migrations

### Authentication
- **Replit Auth**: OpenID Connect integration for user login via Replit
- **Passport.js**: Authentication middleware with OpenID client strategy
- **express-session**: Session management with PostgreSQL store

### UI Components
- **shadcn/ui**: Pre-built accessible components using Radix UI primitives
- **Radix UI**: Headless UI primitives for dialogs, dropdowns, tabs, etc.
- **Lucide React**: Icon library

### Build & Development
- **Vite**: Development server with HMR and production bundling
- **esbuild**: Server-side bundling for production
- **TypeScript**: Type checking across the entire codebase

### Environment Variables Required
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Secret for session encryption
- `REPL_ID` - Replit environment identifier (for auth)
- `ISSUER_URL` - OpenID Connect issuer URL (defaults to Replit)