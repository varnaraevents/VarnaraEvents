# Varnara Events - Event Management Platform

## Overview

Varnara Events is a modern, culturally-rich event management website specializing in traditional Indian celebrations and professional events. The platform combines traditional Indian aesthetics (warm maroons, burgundies, and golden accents) with contemporary web design patterns to create an elegant, trustworthy brand presence.

The application serves as a comprehensive showcase and lead generation platform for Varnara Events' services, including weddings, corporate conferences, product launches, birthdays, anniversaries, and concerts. It features dynamic content presentation, interactive contact forms, and real-time chat capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design tokens
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state
- **Form Handling**: React Hook Form with Zod validation

**Design System:**
- Custom color palette based on traditional Indian aesthetics (deep maroon, burgundy, golden amber)
- Typography: Playfair Display (headings), Inter (body), Cinzel (accent)
- Component library follows "new-york" shadcn/ui style
- Responsive design with mobile-first approach
- Cultural authenticity inspired by WeddingWire, The Knot, and Indian wedding sites (WedMeGood, ShaadiSaga)

**Key Features:**
- Dynamic hero slider showcasing event types
- Modal-based contact form system
- Fixed chatbot widget for instant interaction
- Quick contact buttons (WhatsApp, phone, email)
- Diwali celebration promotional banner
- Event-specific landing pages

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ES Modules)
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL (via Neon serverless driver)
- **Validation**: Zod schemas for request/response validation

**API Design:**
- RESTful endpoints under `/api` prefix
- Endpoints:
  - `POST /api/contact` - Submit contact form
  - `GET /api/contact` - Retrieve contact submissions
  - `POST /api/chat` - Submit chat message and receive automated response
  - `GET /api/chat` - Retrieve chat history

**Data Storage Strategy:**
- Development: In-memory storage (MemStorage class) for rapid prototyping
- Production-ready: Drizzle ORM with PostgreSQL schema defined
- Two primary tables: `contact_submissions` and `chat_messages`
- UUID primary keys with automatic timestamp tracking

**Error Handling:**
- Zod validation on all inputs
- Structured error responses with status codes
- Request/response logging middleware

### Database Schema

**Tables:**

1. **contact_submissions**
   - `id` (varchar, UUID, primary key)
   - `name` (text, required)
   - `email` (text, required)
   - `phone` (text, required, 10-digit validation)
   - `message` (text, required)
   - `created_at` (timestamp)

2. **chat_messages**
   - `id` (varchar, UUID, primary key)
   - `message` (text, required)
   - `response` (text, nullable)
   - `created_at` (timestamp)

**Validation Rules:**
- Email: Standard email format validation
- Phone: 10-digit numeric format
- Name: Minimum 2 characters
- Message: Minimum 10 characters

### External Dependencies

**Third-Party Services:**
- **Neon Database**: Serverless PostgreSQL hosting
- **Google Fonts**: Custom font families (Playfair Display, Inter, Cinzel)
- **WhatsApp Business**: Direct messaging integration via wa.me links

**Communication Channels:**
- Phone: Direct tel: links
- Email: mailto: links to info@varnaraevents.com
- WhatsApp: Link to +919876543210

**Development Tools:**
- Replit-specific plugins (cartographer, dev banner, runtime error overlay)
- Drizzle Kit for database migrations
- ESBuild for production builds

**Asset Management:**
- Generated images stored in `attached_assets/generated_images/`
- Static assets served via Vite alias system
- Image assets include event types, logos, and cultural decorations

**Chatbot System:**
- Automated response system with predefined friendly messages
- No external AI service integration (uses random response selection)
- Messages stored for future reference and analytics