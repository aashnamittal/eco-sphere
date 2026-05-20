# 📘 How to Put EcoSphere on GitHub & Add to Your CV

---

## STEP 1 — Install Git (if you haven't)

Download from: https://git-scm.com/downloads
After install, open Terminal (Mac/Linux) or Git Bash (Windows):

```bash
git --version   # should print: git version 2.x.x
```

---

## STEP 2 — Configure Git (one-time setup)

```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

---

## STEP 3 — Create a GitHub Account

Go to https://github.com → Sign Up (it's free)

---

## STEP 4 — Create a New Repository on GitHub

1. Click the **+** button (top right) → **New repository**
2. Name it: `ecosphere`
3. Description: `🌍 Climate & Sustainability Dashboard | HTML CSS JS Tailwind Chart.js`
4. Set to **Public** (so recruiters can see it!)
5. ❌ Do NOT check "Add README" (we already have one)
6. Click **Create repository**

---

## STEP 5 — Push Your Code

In your project folder (where index.html is), run:

```bash
# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "🌍 Initial commit: EcoSphere climate dashboard"

# Connect to GitHub (copy this from YOUR repo page)
git remote add origin https://github.com/YOURUSERNAME/ecosphere.git

# Push!
git branch -M main
git push -u origin main
```

✅ Your code is now on GitHub!

---

## STEP 6 — Deploy Live Website (GitHub Pages — FREE)

1. Go to your repo on GitHub
2. Click **Settings** → scroll to **Pages** (left sidebar)
3. Under "Source" → select **Deploy from a branch**
4. Branch: `main` / Folder: `/ (root)`
5. Click **Save**

⏳ Wait 2-3 minutes, then your site is live at:
👉 `https://YOURUSERNAME.github.io/ecosphere`

---

## STEP 7 — Add the Live URL to Your Repo

1. Go to your repo main page
2. Click the ⚙️ gear icon (top right, near "About")
3. Paste your GitHub Pages URL in "Website"
4. Save

Now your repo looks professional with a live demo link!

---

## STEP 8 — Add to Your CV

In the Projects section of your CV, write:

```
EcoSphere — Climate & Sustainability Tracker
Tech: HTML5, CSS3, JavaScript, Tailwind CSS, Chart.js
• Built an interactive climate data dashboard with animated KPIs,
  CO₂ emissions charts, Paris Agreement progress tracking, and
  a personal carbon footprint calculator
• Implemented Intersection Observer API for scroll animations,
  responsive design for all screen sizes
🔗 Live: https://yourusername.github.io/ecosphere
📁 Code: https://github.com/yourusername/ecosphere
```

---

## STEP 9 — Keep Your Repo Active (IMPORTANT for CV!)

Recruiters look at your GitHub activity. Add commits regularly:

```bash
# After making any change
git add .
git commit -m "feat: added ocean temperature data"
git push
```

Good commit message prefixes:
- `feat:` — new feature
- `fix:` — bug fix
- `style:` — visual changes
- `docs:` — README updates
- `refactor:` — code cleanup

---

## Pro Tips

✅ Pin this repo on your GitHub profile (click "Customize your pins")
✅ Add a good profile picture & bio to GitHub
✅ Write a detailed README (already done!)
✅ Add topics to your repo: `climate`, `javascript`, `tailwindcss`, `chartjs`, `sustainability`
   (Go to repo → click gear next to About → add topics)
✅ Include both the GitHub link AND the live demo link in your CV
