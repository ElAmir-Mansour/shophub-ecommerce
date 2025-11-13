# 🚀 GitHub Pages Deployment Guide

Complete guide to deploy your ShopHub e-commerce website to GitHub Pages.

---

## 📋 Prerequisites

- GitHub account
- Git installed on your computer
- Firebase configured (see FIREBASE_SETUP.md)

---

## 🎯 Quick Deployment (5 Steps)

### Step 1: Install gh-pages

```bash
cd /Users/elamir/Desktop/ecommerce-website
npm install --save-dev gh-pages
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `shophub-ecommerce` (or any name)
3. Choose Public or Private
4. **Don't initialize** with README (we already have one)
5. Click "Create repository"

### Step 3: Initialize Git and Push

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - ShopHub E-commerce"

# Add remote (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/shophub-ecommerce.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Update Configuration

Edit `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/shophub-ecommerce/'  // Replace with your repo name
})
```

### Step 5: Deploy

```bash
# Build and deploy in one command
npm run deploy
```

🎉 **Done!** Your site will be live at:
`https://YOUR-USERNAME.github.io/shophub-ecommerce/`

---

## 📝 Detailed Steps

### 1. Update package.json

Add deployment scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### 2. Configure Base URL

In `vite.config.js`, set the base path to match your repository name:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repository-name/',  // Important!
})
```

**Example:**
- Repo: `https://github.com/john/my-shop`
- Base: `/my-shop/`

### 3. Set Up GitHub Repository

**Option A: New Repository**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
git push -u origin main
```

**Option B: Existing Repository**
```bash
git add .
git commit -m "Add e-commerce project"
git push
```

### 4. Deploy to GitHub Pages

```bash
npm run deploy
```

This will:
1. Build your project (`npm run build`)
2. Create a `gh-pages` branch
3. Push the `dist` folder to that branch
4. GitHub Pages will automatically serve it

### 5: Enable GitHub Pages

1. Go to your GitHub repository
2. Click "Settings"
3. Scroll to "Pages" in left sidebar
4. Under "Source", select "gh-pages" branch
5. Click "Save"

---

## 🔄 Update Process

Whenever you make changes:

```bash
# Make your changes
git add .
git commit -m "Description of changes"
git push

# Deploy updates
npm run deploy
```

---

## ⚙️ Advanced Configuration

### Custom Domain

1. **Buy a domain** (from Namecheap, GoDaddy, etc.)

2. **Add CNAME file**
   Create `public/CNAME` file:
   ```
   yourdomain.com
   ```

3. **Configure DNS**
   Add these records in your domain provider:
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   
   Type: A
   Name: @
   Value: 185.199.109.153
   
   Type: A
   Name: @
   Value: 185.199.110.153
   
   Type: A
   Name: @
   Value: 185.199.111.153
   
   Type: CNAME
   Name: www
   Value: YOUR-USERNAME.github.io
   ```

4. **Update GitHub Settings**
   - Go to repository Settings → Pages
   - Enter your custom domain
   - Enable "Enforce HTTPS"

### Environment Variables

GitHub Pages is static, so environment variables need special handling:

**Option 1: Expose in Build** (Not secure for secrets!)
```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  define: {
    '__FIREBASE_CONFIG__': JSON.stringify({
      apiKey: process.env.VITE_FIREBASE_API_KEY,
      // ... other config
    })
  }
})
```

**Option 2: Use GitHub Secrets** (Recommended)
1. Go to repository Settings → Secrets and variables → Actions
2. Add your Firebase config as secrets
3. Use GitHub Actions to inject them during build

---

## 🔒 Security for GitHub Pages

### Important Notes:

1. **API Keys are Public**
   - On GitHub Pages, your Firebase API key will be visible
   - This is OK! Firebase security is in Firestore rules
   - Never put secret keys in frontend

2. **Secure Your Firebase**
   - Set proper Firestore rules (see FIREBASE_SETUP.md)
   - Enable App Check for production
   - Use Firebase Authentication

3. **.env File**
   - Never commit .env to GitHub
   - Already in .gitignore ✅
   - Rebuild after changing env variables

---

## 🐛 Troubleshooting

### Issue: "404 Not Found" when deployed

**Solution**: Make sure `base` in vite.config.js matches your repo name

```javascript
// If repo is: github.com/john/my-shop
base: '/my-shop/'  // Must match!
```

### Issue: "Blank page" after deployment

**Solutions:**
1. Check browser console for errors
2. Verify base URL is correct
3. Clear browser cache
4. Check if build succeeded: `npm run build`

### Issue: "Module not found" errors

**Solution**: Run fresh build
```bash
rm -rf dist node_modules
npm install
npm run build
npm run deploy
```

### Issue: Changes not showing

**Solution**: Clear cache and hard refresh
- Chrome: Ctrl+Shift+R (Cmd+Shift+R on Mac)
- Or open in incognito mode

### Issue: Firebase not working on deployed site

**Solutions:**
1. Check Firebase config in .env
2. Add deployed URL to Firebase authorized domains:
   - Firebase Console → Authentication → Settings
   - Add `your-username.github.io`
3. Rebuild and redeploy

---

## 📊 Deployment Checklist

### Before First Deploy:
- [ ] Firebase configured
- [ ] .env file created (not committed)
- [ ] vite.config.js base URL set
- [ ] package.json has deploy scripts
- [ ] gh-pages installed
- [ ] Git repository created
- [ ] Code pushed to GitHub

### Deploy:
- [ ] Run `npm run build` (test build works)
- [ ] Run `npm run deploy`
- [ ] Wait 2-3 minutes
- [ ] Visit your GitHub Pages URL
- [ ] Test all features

### After Deploy:
- [ ] Test authentication
- [ ] Test adding to cart
- [ ] Test checkout process
- [ ] Test dark mode
- [ ] Test on mobile
- [ ] Add URL to Firebase authorized domains

---

## 🎨 Custom GitHub Pages Setup

### Method 1: Automatic (Recommended)

Use the `gh-pages` package (already set up):
```bash
npm run deploy
```

### Method 2: Manual

1. Build project:
   ```bash
   npm run build
   ```

2. Go to GitHub repository settings

3. Under "Pages", select "Deploy from a branch"

4. Create `gh-pages` branch and upload `dist` folder

5. Select `gh-pages` branch as source

---

## 📈 Monitoring Your Deployment

### Check Build Status

View your latest deployment:
1. Go to your GitHub repository
2. Click "Actions" tab
3. See build/deploy status

### View Deployment

Your site URL format:
```
https://YOUR-USERNAME.github.io/REPO-NAME/
```

Example:
```
https://john.github.io/shophub-ecommerce/
```

---

## 🔄 Continuous Deployment (Optional)

Set up automatic deployment on every push:

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm install
    
    - name: Build
      run: npm run build
      env:
        VITE_FIREBASE_API_KEY: ${{ secrets.VITE_FIREBASE_API_KEY }}
        VITE_FIREBASE_AUTH_DOMAIN: ${{ secrets.VITE_FIREBASE_AUTH_DOMAIN }}
        VITE_FIREBASE_PROJECT_ID: ${{ secrets.VITE_FIREBASE_PROJECT_ID }}
        VITE_FIREBASE_STORAGE_BUCKET: ${{ secrets.VITE_FIREBASE_STORAGE_BUCKET }}
        VITE_FIREBASE_MESSAGING_SENDER_ID: ${{ secrets.VITE_FIREBASE_MESSAGING_SENDER_ID }}
        VITE_FIREBASE_APP_ID: ${{ secrets.VITE_FIREBASE_APP_ID }}
    
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

Then add your Firebase config to GitHub Secrets.

---

## 🎯 Alternative Hosting Options

If GitHub Pages doesn't work for you:

### Vercel (Easier)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

---

## 📞 Need Help?

**Common Resources:**
- GitHub Pages Docs: https://pages.github.com/
- Vite Deployment: https://vitejs.dev/guide/static-deploy.html
- gh-pages package: https://github.com/tschaub/gh-pages

---

## ✅ Final Steps

After successful deployment:

1. ✅ Add site URL to README
2. ✅ Test all features on live site
3. ✅ Add to Firebase authorized domains
4. ✅ Share with friends!
5. ✅ Add to your portfolio

---

**Your e-commerce site is now live!** 🎉

URL: `https://YOUR-USERNAME.github.io/REPO-NAME/`
