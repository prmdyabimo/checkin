# @point-hub/checkin

Point Checkin is a Vue 3 Progressive Web Application (PWA) for location-based check-in functionality.

## Quick Start

### Project setup
```bash
yarn install
```

### Development
```bash
# Run development server (HTTP)
yarn serve

# Run development server (HTTPS)
yarn serve:https
```

### Production Build
```bash
# Build for Vercel deployment
yarn build

# Build for local testing
yarn build:local
```

### Testing
```bash
# Run unit tests
yarn test:unit

# Run e2e tests
yarn test:e2e
```

### Linting
```bash
yarn lint
```

## Environment Setup

Copy `.env.example` to `.env` and configure:

```env
VUE_APP_API_ENDPOINT=http://52.74.60.84/checkin-api/v1
VUE_APP_SOCKET_ENDPOINT=http://52.74.60.84:3000
VUE_APP_GTAG_ID=your-google-analytics-id
VUE_APP_GRECAPTCHA=your-recaptcha-key
```

## Deployment

This project is configured for deployment to Vercel.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## Documentation

- [CLAUDE.md](./CLAUDE.md) - Architecture and development guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment instructions for Vercel

## Tech Stack

- Vue 3
- Vue Router 4
- Vuex 4
- Tailwind CSS
- Axios
- Socket.IO Client
- Leaflet Maps
- PWA (Service Worker)

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
