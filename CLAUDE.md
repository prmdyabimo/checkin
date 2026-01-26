# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Point Checkin is a Vue 3 Progressive Web Application (PWA) for location-based check-in functionality. The application uses Vuex for state management, Vue Router for navigation, and integrates with a backend API for authentication and data persistence.

## Development Commands

```bash
# Install dependencies
yarn install

# Run development server (HTTP)
yarn serve

# Run development server with HTTPS
yarn serve:https

# Build for production (outputs to build/X.X.X directory based on version)
yarn build

# Run unit tests (Jest)
yarn test:unit

# Run e2e tests (Cypress)
yarn test:e2e

# Lint and fix files
yarn lint
```

## Application Architecture

### Core Technologies
- **Vue 3** with Composition API support
- **Vue Router 4** for routing with lazy-loaded views
- **Vuex 4** for state management
- **Tailwind CSS** (PostCSS 7 compat) for styling
- **Axios** for HTTP requests with interceptors
- **Socket.IO Client** for real-time communication
- **Leaflet** for map functionality (replaced Google Maps)

### Directory Structure

```
src/
├── components/       # Reusable UI components (modals, forms, etc.)
├── layouts/          # Layout wrappers (AppLayout, AuthLayout, GuestLayout)
├── views/            # Route-level components
│   ├── app/          # Authenticated app views (Home, Create, Account, etc.)
│   ├── auth/         # Authentication views (Login, Signup)
│   └── [root]        # Public pages (Terms, Policy, Support)
├── store/            # Vuex store modules
│   └── modules/      # auth.js module for authentication state
├── lib/              # Utility classes (Form, FormError, socket)
├── router/           # Vue Router configuration
├── axios.js          # Axios instance with interceptors
└── main.js           # Application entry point
```

### Authentication Flow

The application uses token-based authentication:

1. **Login**: User credentials sent to `/auth/login`, token stored in cookie
2. **Token Authentication**: All authenticated routes trigger `auth/loginUsingToken` action before entering
3. **Axios Interceptor**: Automatically adds `Bearer` token from cookie to all requests
4. **401 Handling**: Unauthorized responses redirect to `/auth/login`
5. **Active Group**: Users belong to groups; active group stored in cookie and Vuex

Key files:
- `src/axios.js:10-52` - Request/response interceptors and auth token handling
- `src/store/modules/auth.js` - Authentication state, login actions, group management
- `src/router/index.js:58-61` - Route guard for authenticated pages

### Layout System

Three main layouts wrap different route groups:

- **AppLayout**: Authenticated app pages (requires login token)
- **AuthLayout**: Login and signup pages
- **GuestLayout**: Public pages (Terms, Policy, Support)

### State Management

Vuex store is modular:
- **auth module** (`src/store/modules/auth.js`):
  - `authUser`: Current authenticated user data
  - `activeGroup`: Currently selected group
  - `groups`: All groups user belongs to
  - Actions: `login`, `loginUsingToken`, `updateActiveGroup`

### Real-time Updates

Socket.IO connection established in `src/lib/socket.js` (hardcoded to `localhost:3000`). The main `App.vue` component listens for:
- `appVersion` events to handle application updates
- Automatic reload for major/minor version updates
- User prompt for patch updates

### PWA Features

- Service worker configuration in `src/service-worker.js`
- Custom workbox InjectManifest mode (see `vue.config.js:15-21`)
- Update detection via service worker `controllerchange` event
- `UpdateApp` component handles user-facing update prompts

### Form Handling

Custom `Form` class (`src/lib/Form.js`) provides:
- Field binding and validation
- Error handling via `FormError` class
- Form reset functionality

### API Integration

Base API endpoint configured via `VUE_APP_API_ENDPOINT` environment variable. Axios instance:
- 2-minute timeout
- Console logging in non-production
- Automatic Bearer token injection
- 401 redirect to login

## Environment Variables

Required variables in `.env`:
```
VUE_APP_API_ENDPOINT=     # Backend API URL (e.g., http://52.74.60.84/checkin-api/v1)
VUE_APP_SOCKET_ENDPOINT=  # Socket.IO server URL (e.g., http://52.74.60.84:3000)
VUE_APP_GTAG_ID=          # Google Analytics tracking ID
VUE_APP_GRECAPTCHA=       # reCAPTCHA site key
```

Environment files:
- `.env` - Local development (not committed)
- `.env.production` - Production environment (not committed, use Vercel env vars)
- `.env.example` - Example configuration (committed)

## Styling

Tailwind CSS configured with:
- Primary brand color: `#1E8E42` (accessible via `text-primary`, `bg-primary`, etc.)
- PurgeCSS enabled for production builds
- Custom configuration in `tailwind.config.js`

## Testing

- **Unit tests**: Jest with Vue Test Utils in `tests/unit/`
- **E2E tests**: Cypress in `tests/e2e/`
- Jest configured to transform `.vue` files with `vue-jest`

## Build Process

Production builds:
- `yarn build` - Builds to `dist/` directory for Vercel deployment
- `yarn build:local` - Builds to `build/[VERSION]/` directory for local testing
- Version injected via `vue.config.js` as `process.env.VUE_APP_VERSION`
- Development server runs on port 8080 with host check disabled
- Symlinks disabled in webpack config

## Deployment

The application is configured for deployment to **Vercel**:

- `vercel.json` - Vercel configuration with SPA routing and security headers
- Build output: `dist/` directory
- Environment variables must be set in Vercel dashboard or CLI
- See `DEPLOYMENT.md` for detailed deployment instructions

Production API endpoint: `http://52.74.60.84/checkin-api/v1`

## Common Components

Key reusable components in `src/components/`:
- `WebCam.vue` - Camera access for check-ins
- `PointCamera.vue` - Location/map pointing interface
- `ChooseGroup.vue` - Group selection modal
- `Filter.vue` - Data filtering interface
- `Export.vue` - Data export functionality
- `Loading.vue` - Loading state indicator
- `Popup.vue` - Generic modal/popup wrapper
