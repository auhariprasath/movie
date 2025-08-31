# Deployment Guide

This guide will help you deploy your React Movie App to various platforms.

## Build for Production

First, build your application:

```bash
npm run build
```

This will create a `dist` folder with your production-ready files.

## Deployment Options

### 1. GitHub Pages (Free)

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

### 2. Netlify (Free)

1. Drag and drop your `dist` folder to [Netlify](https://netlify.com)
2. Or connect your GitHub repository for automatic deployments

### 3. Vercel (Free)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### 4. Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Initialize and deploy:
   ```bash
   firebase init hosting
   firebase deploy
   ```

## Environment Variables

If you need to add environment variables, create a `.env` file:

```env
VITE_API_KEY=your_api_key_here
VITE_API_URL=https://api.example.com
```

Remember to add `.env` to your `.gitignore` file!

## Troubleshooting

- Make sure all dependencies are installed: `npm install`
- Clear build cache: `rm -rf dist && npm run build`
- Check console for any build errors
- Ensure all import paths are correct 