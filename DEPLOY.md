# GitHub Pages Deployment Guide

## Setup Complete! ✅

Your DNA 3D Visualization app is ready to deploy to GitHub Pages.

## Steps to Deploy:

1. **Create a GitHub repository** named `dna-3d` (or your preferred name)

2. **Initialize git and push your code:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: DNA to RNA 3D visualization"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/dna-3d.git
   git push -u origin main
   ```

3. **Deploy to GitHub Pages:**
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages:**
   - Go to your repo on GitHub
   - Click Settings → Pages
   - Under "Source", select "Deploy from a branch"
   - Choose `gh-pages` branch and `/ (root)`
   - Click Save

5. **Access your app:**
   - Your app will be live at: `https://YOUR_USERNAME.github.io/dna-3d/`
   - It may take a few minutes to become available

## Important Notes:

- If your repo has a different name, update `base` in `vite.config.js`
- The `gh-pages` branch is created automatically by the deploy script
- To update the live site, just run `npm run deploy` again

## Commands:

- `npm run build` - Build the app for production
- `npm run deploy` - Build and deploy to GitHub Pages
- `npm run dev` - Run locally for development

## Troubleshooting:

If the site doesn't load:
1. Check that GitHub Pages is enabled in Settings
2. Verify the `gh-pages` branch exists
3. Ensure `vite.config.js` has the correct `base` path
4. Wait 5-10 minutes for GitHub to deploy

## Cost: 
**FREE** for public repositories!