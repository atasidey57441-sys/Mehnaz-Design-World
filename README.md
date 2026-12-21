# Mehnaz Design World

Static website (plain HTML, CSS and JavaScript). No build step.

## Structure
- index.html: the whole site
- assets/: logo images
- vercel.json: Vercel settings

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel choose Add New, then Project, and import the repository.
3. Framework Preset: Other. Leave Build Command and Output Directory empty.
4. Click Deploy.

Or with the CLI: run `npx vercel` in this folder, then `npx vercel --prod`.
