# Suvishesh Yashom LLP — Website

Full-stack corporate website: React + Tailwind + Supabase

## 🚀 Setup in VS Code

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Create .env file
Create a `.env` file in root folder with:
```
VITE_SUPABASE_URL=https://aeqzjjurpkprzrrdsgou.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFlcXpqanVycGtwcnpycmRzZ291Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyNTI0MjksImV4cCI6MjA5NjgyODQyOX0.oS4-GHPr0_7E3m3UjgeVmJUnNRI5uFS1V7vi30RFoDY
```

### Step 3 — Setup Supabase database
1. Go to https://supabase.com > your project > SQL Editor
2. Paste and run the contents of `SUPABASE_SETUP.sql`
3. Go to Authentication > Users > Add User > create your admin login

### Step 4 — Run locally
```bash
npm run dev
```
Visit: http://localhost:5173

### Step 5 — Deploy on Vercel
1. Push to GitHub
2. Go to vercel.com > Import repo
3. Add your .env variables in Vercel settings
4. Deploy!

## 📄 Pages
- `/` — Home
- `/about` — About Us
- `/services` — Services
- `/why-us` — Why Choose Us
- `/contact` — Contact (saves to Supabase)
- `/admin` — Admin Dashboard (protected)
- `/admin/login` — Admin Login

## 🎨 Colors
- Navy: `#0F172A`
- Cyan: `#06B6D4`
