# Retool Dashboard Repository Setup Guide

## Step 1: Set up Git Repository (After Git is available)

After restarting your terminal or rebooting (to pick up the installed Git), run these commands:

```bash
# Initialize the repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: Retool dashboard components with authentication and CRUD"

# Set main branch (optional, but recommended)
git branch -M main
```

## Step 2: Create GitHub Repository

1. Go to https://github.com
2. Click "New Repository" (+ button)
3. Name it: `retool-dashboard-components`
4. Keep it public or private as you prefer
5. **DON'T** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## Step 3: Push to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

```bash
# Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/retool-dashboard-components.git

# Push to GitHub
git push -u origin main
```

## Step 4: Enable GitHub Codespaces

1. Go to your repository on GitHub
2. Click the green "Code" button
3. Select "Codespaces" tab
4. Click "Create codespace on main"

## Step 5: Development in Codespace

Once your Codespace is ready, run these commands:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Or build for production
npm run build:retool
```

## Alternative: Direct GitHub Upload

If Git commands don't work, you can:

1. Create a new repository on GitHub
2. Upload files directly using GitHub's web interface
3. Then create a Codespace from there

## Quick Commands for Codespace

```bash
# Install and start development
npm install && npm run dev

# Type checking
npm run type-check

# Build for Retool deployment
npm run build:retool

# Run linting
npm run lint
```

The built files for Retool will be in the `dist/` folder after running `npm run build:retool`.