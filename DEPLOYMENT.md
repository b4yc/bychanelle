# Deployment Guide - Vercel

This project is configured for deployment to Vercel.

## Quick Start

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy to Vercel

**Option A: Web Interface (Recommended)**
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click **"New Project"**
4. Import your GitHub repository
5. Vercel will auto-detect Vite and configure it
6. Click **"Deploy"**

**Option B: CLI**
```bash
npm i -g vercel
vercel
```

### 3. Connect Your Domain

1. In Vercel dashboard: Project → **Settings** → **Domains**
2. Add `bychanelle.com` and `www.bychanelle.com`
3. Follow DNS instructions provided by Vercel
4. Update DNS records in your domain registrar (Squarespace)

**For Squarespace-specific instructions, see `SQUARESPACE_DEPLOYMENT.md`**

## Configuration

The project includes `vercel.json` which configures:
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing (all routes serve index.html)

## Continuous Deployment

Once connected to GitHub:
- Every push to your main branch automatically triggers a new deployment
- Preview deployments are created for pull requests
- No manual steps needed!

## Testing Locally

Test the production build before deploying:
```bash
npm run build
npm run preview
```

Visit `http://localhost:4173` to preview the production build.

## Notes

- Vercel automatically handles HTTPS/SSL certificates
- Global CDN ensures fast loading worldwide
- Free tier is generous for personal projects
- Build logs and analytics available in Vercel dashboard
