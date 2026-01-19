# Overview

This is a Digital Workshop Collaboration Board application built as a React-based platform for collective intelligence and product creation. The platform guides users through structured product development phases, from ideation to implementation, leveraging AI assistance and community collaboration.

The application serves as an augmented collective intelligence platform that helps individuals and teams build products by combining their expertise with AI guidance and peer collaboration. Users can choose different paths based on their starting point (work problems, skills/passion, or existing ideas) and progress through systematic development phases.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The application is built as a Single Page Application (SPA) using React 18 with TypeScript, leveraging Vite as the build tool. The architecture follows a component-based design with a main App component managing global application state and routing between different views (landing, community, profile-builder, path-picker, workspace).

Key architectural decisions include:
- **State Management**: Uses React's built-in useState and Context API for profile data management, avoiding external state management libraries for simplicity
- **Component Structure**: Modular component design with clear separation between UI components (/ui folder) and feature components
- **Styling**: Tailwind CSS for utility-first styling with a comprehensive design system built on Radix UI primitives
- **Animation**: Motion (Framer Motion) library for particle systems and interactive animations

## User Journey Flow

The application implements a structured user onboarding and workspace flow:
1. **Landing Page**: Initial entry point with hero section and call-to-action
2. **Profile Builder**: Multi-step form collecting personal, professional, and consent information
3. **Path Picker**: Users choose between three development paths (work-problem, skills-passion, existing-idea)
4. **Workspace**: Interactive development environment with phase-based progression
5. **Community**: Networking and collaboration features

## AI Integration Architecture

The platform integrates AI assistance throughout the user journey:
- **AI Interview System**: Voice and text-based profile building with MediaRecorder API for audio capture
- **AI Help Widgets**: Contextual assistance for understanding questions and overcoming blocks
- **AI Connection Advisor**: Intelligent networking recommendations based on user profiles
- **AI Networking Widget**: Community matching and collaboration suggestions

## Interactive Features

The workspace implements several sophisticated interactive components:
- **Canvas System**: Infinite canvas for sticky notes and idea organization with pan/zoom functionality
- **Particle Systems**: Global and localized particle animations for visual appeal
- **Phase Management**: Structured development phases with progress tracking
- **Real-time Collaboration**: Community widgets and expert matching

## Authentication System

Production-ready Replit Auth integration with full OAuth provider support:
- **Multi-provider Support**: Google, GitHub, X (Twitter), Apple, and email/password login
- **PKCE Security**: Full PKCE (Proof Key for Code Exchange) implementation with SHA256 for OAuth security compliance
- **Dual-server Architecture**: Authentication Server (port 3000) and Development Server (port 5000) with Vite proxy
- **Session Management**: PostgreSQL-backed sessions with secure cookie configuration and SameSite protection
- **Join Request Workflows**: Complete collective membership and invitation system
- **React Query Integration**: Client-side authentication hooks and utilities for efficient API state management

Recent Updates (September 2025):
- Fixed PKCE authentication requirement by switching to `@govtechsg/passport-openidconnect` with native PKCE support
- Implemented origin detection logic for proper callback URL handling (public domain vs localhost)
- Added comprehensive database schema for users, profiles, collectives, memberships, join_requests, and invitations
- Configured secure production settings: SameSite cookies, CORS, authentication middleware

## Component Design System

Built on Radix UI primitives with custom styling:
- Comprehensive UI component library (40+ components) including buttons, cards, dialogs, forms
- Consistent design tokens and theming system
- Accessibility-first approach through Radix UI foundation
- Responsive design patterns with mobile-first approach

# External Dependencies

## Core Framework Dependencies
- **React 18.3.1**: Main frontend framework with hooks and context
- **TypeScript**: Type safety and developer experience
- **Vite**: Fast build tool and development server

## UI and Design System
- **Radix UI**: Complete suite of unstyled, accessible UI primitives (@radix-ui/react-*)
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **Motion (Framer Motion)**: Animation library for particle systems and interactions

## Form and Input Handling
- **React Hook Form**: Form state management and validation
- **Input OTP**: One-time password input components

## Charts and Visualization
- **Recharts**: Data visualization and charting library

## Media and Export
- **jsPDF**: PDF generation for workspace export functionality
- **html2canvas**: Screenshot capture for workspace documentation

## Development Tools
- **Class Variance Authority**: Utility for creating type-safe component variants
- **clsx**: Conditional className utility
- **Tailwind Merge**: Utility for merging Tailwind classes

## Audio and Media
- **MediaRecorder API**: Browser native API for voice recording in AI interviews
- **Web Audio API**: For audio processing and playback

## Additional Utilities
- **Date Handling**: React Day Picker for calendar functionality
- **Theme Management**: Next Themes for dark/light mode support
- **Toast Notifications**: Sonner for user feedback
- **Carousel**: Embla Carousel for image galleries
- **Command Palette**: CMDK for search and command interfaces
- **Drawer/Modal**: Vaul for mobile-friendly bottom sheets
- **Resizable Panels**: React Resizable Panels for layout management

## GitHub Transfer Note (January 2026)
- The project is ready for GitHub transfer.
- **Manual Transfer Recommendation**: Since the GitHub connector was dismissed, use the manual transfer method:
  1. Create a new repository on GitHub.
  2. Use the Replit Git interface or bash to link the repository: `git remote add origin <your-github-repo-url>`.
  3. Push changes: `git push -u origin main`.
- **Secrets Management**: Sensitive keys (like `SESSION_SECRET`, `DATABASE_URL`, `OPENAI_API_KEY`) must be configured as GitHub Actions Secrets if using CI/CD, or as environment variables in your deployment environment.
- **Database**: Ensure the PostgreSQL connection string is updated for the target environment.