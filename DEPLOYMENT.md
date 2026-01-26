# Deployment Guide - Vercel

## Prerequisites

1. Install Vercel CLI (optional, for CLI deployment):
```bash
npm i -g vercel
```

2. Create a Vercel account at https://vercel.com

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to Git repository** (GitHub, GitLab, or Bitbucket)

2. **Import project to Vercel**
   - Go to https://vercel.com/new
   - Import your Git repository
   - Vercel will auto-detect the Vue.js framework

3. **Configure Environment Variables**

   In the Vercel project settings, add these environment variables:

   ```
   VUE_APP_API_ENDPOINT=http://52.74.60.84/checkin-api/v1
   VUE_APP_GTAG_ID=your-google-analytics-id
   VUE_APP_GRECAPTCHA=your-recaptcha-key
   ```

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your application

### Option 2: Deploy via CLI

1. **Login to Vercel**
```bash
vercel login
```

2. **Deploy to Vercel**
```bash
vercel
```

3. **Set Environment Variables** (first deployment only)
```bash
vercel env add VUE_APP_API_ENDPOINT production
# Enter: http://52.74.60.84/checkin-api/v1

vercel env add VUE_APP_GTAG_ID production
# Enter your Google Analytics ID

vercel env add VUE_APP_GRECAPTCHA production
# Enter your reCAPTCHA key
```

4. **Deploy to Production**
```bash
vercel --prod
```

## Environment Variables

The following environment variables need to be configured in Vercel:

| Variable | Description | Example |
|----------|-------------|---------|
| `VUE_APP_API_ENDPOINT` | Backend API base URL | `http://52.74.60.84/checkin-api/v1` |
| `VUE_APP_GTAG_ID` | Google Analytics Tracking ID | `G-XXXXXXXXXX` |
| `VUE_APP_GRECAPTCHA` | Google reCAPTCHA Site Key | `6Lxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx` |

## Build Configuration

The project is configured with:
- **Build Command**: `yarn build`
- **Output Directory**: `dist`
- **Install Command**: `yarn install`
- **Development Command**: `yarn serve`

These are defined in `vercel.json` and will be automatically detected.

## Post-Deployment

After successful deployment:

1. **Test the application** at the Vercel URL provided
2. **Configure custom domain** (optional) in Vercel project settings
3. **Enable automatic deployments** from your Git branch

## Continuous Deployment

Once connected to Git:
- Every push to `main` branch triggers a production deployment
- Pull requests get preview deployments automatically
- Vercel provides unique URLs for each deployment

## Important Notes

1. **API Endpoint**: Make sure your backend API at `http://52.74.60.84/checkin-api/v1` is accessible and has proper CORS configuration to allow requests from your Vercel domain.

2. **CORS Configuration**: Your backend should allow requests from:
   - Your Vercel production URL (e.g., `https://your-app.vercel.app`)
   - Preview deployment URLs (`https://*-your-username.vercel.app`)

3. **Socket.IO**: The current Socket.IO configuration in `src/lib/socket.js` is hardcoded to `localhost:3000`. You may need to update this for production use.

4. **HTTPS**: Vercel provides automatic HTTPS. Consider updating your API endpoint to use HTTPS if available.

## Troubleshooting

### Build Fails with "digital envelope routines::unsupported" Error

This error occurs when using Node.js v17+ with older webpack versions. The project is already configured to handle this:

- `vercel.json` includes `NODE_OPTIONS=--openssl-legacy-provider`
- `package.json` scripts use `cross-env` for cross-platform compatibility
- `package.json` engines specify Node.js v14-v18 for Vercel

If you still encounter this error:
1. Check that Vercel is using Node.js v18 or lower (configured in `package.json` engines)
2. Verify the build command in Vercel settings matches: `cross-env NODE_OPTIONS=--openssl-legacy-provider vue-cli-service build`
3. Check the build logs for the actual Node.js version being used

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility (v14-v18)

### Environment Variables Not Working
- Make sure variables are prefixed with `VUE_APP_`
- Redeploy after adding/changing environment variables

### API Connection Issues
- Verify API endpoint is accessible
- Check CORS configuration on backend
- Inspect browser console for errors

## Local Build Test

Before deploying, test the production build locally:

```bash
# Build for production
yarn build

# Serve the production build locally (requires serve package)
npx serve -s dist
```

This will run the production build on http://localhost:3000
