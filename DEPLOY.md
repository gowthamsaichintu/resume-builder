# GitHub Pages Deployment Guide

## Step 1: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a repository named: `resume-builder`
3. **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. Click "Create repository"

## Step 2: Add Remote and Push Code

Run these commands in your terminal:

```bash
cd /home/nlg2kor/projects/resume-builder

# Add GitHub as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/resume-builder.git

# Rename master to main
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 3: Configure GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under "Build and deployment":
   - Source: Select "Deploy from a branch"
   - Branch: Select `gh-pages`
   - Folder: `/ (root)`
4. Click **Save**

## Step 4: Deploy

Run the deploy command:

```bash
npm run deploy
```

This will:
- Build your app
- Create a `gh-pages` branch
- Upload the built files to GitHub Pages
- Push automatically

## Step 5: View Your Site

Your resume builder will be live at:
```
https://YOUR_USERNAME.github.io/resume-builder/
```

It takes about 1-2 minutes to go live after deployment.

## To Deploy Updates

Whenever you make changes:

```bash
npm run deploy
```

That's it! Your site will update automatically.

## Troubleshooting

**404 Error?**
- Wait 1-2 minutes for GitHub to process
- Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)

**Blank page?**
- Check that `base: '/resume-builder/'` is in `vite.config.ts`
- Run `npm run build` and check that `dist/` folder exists

**Deploy failed?**
- Make sure you have `gh-pages` installed: `npm list gh-pages`
- Check that `gh` CLI is configured: `gh auth login`
