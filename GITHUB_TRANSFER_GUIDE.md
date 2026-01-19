# Manual GitHub Transfer Guide

To transfer your project to GitHub, follow these steps:

## 1. Create a GitHub Repository
- Go to [GitHub](https://github.com/new) and create a new, empty repository.
- Do **not** initialize it with a README, license, or gitignore (we already have these).

## 2. Link Replit to GitHub
Open the shell in Replit and run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## 3. Configure Secrets
Your app relies on sensitive environment variables. In your GitHub repository:
- Go to **Settings > Secrets and variables > Actions**.
- Add the following as **New repository secrets**:
  - `SESSION_SECRET`: Your express session secret.
  - `DATABASE_URL`: Your PostgreSQL connection string.
  - `OPENAI_API_KEY`: Your OpenAI API key.
  - `REPLIT_DOMAINS`: Your application domains (comma-separated).

## 4. Deployment
If you are deploying outside of Replit:
- Update `vite.config.ts` if your hosting provider requires a specific output directory (currently set to `dist`).
- Ensure your production server environment has access to the database.

## 5. Maintenance
- Regularly push your changes from Replit to keep GitHub in sync: `git push origin main`.
