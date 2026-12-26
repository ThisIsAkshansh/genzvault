# GenZVault

A dark-mode, neon-styled **fashion and social-commerce web experience** featuring creator economy highlights and a trending drops showcase.

**Live Demo:** [genzvault.vercel.app](https://genzvault.vercel.app)

## Screenshot

> `[EDIT_ME: Add a screenshot of https://genzvault.vercel.app at ./public/preview.png]`

## What It Does

- Implements the V1 responsive landing UI (`app/page.tsx`) with a fixed navigation bar (`SHOP`, `REELS`, `CREATORS`, `COMMUNITY`, `Sign In`), hero section (*"OWN THE AESTHETIC"*), feature highlights (*Shop Trends*, *Creator Reels*, *Earn Revenue*), and a *TRENDING DROPS* product grid.
- Styled with custom dark-theme aurora gradients, glassmorphism utilities, and neon accents (`app/globals.css`).
- Includes `@supabase/supabase-js` in `package.json` as a foundation for upcoming auth and catalog persistence.

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`), Google Fonts (`Inter`, `Space Grotesk`)
- **Planned / Installed SDK:** `@supabase/supabase-js`
- **Hosting:** Vercel

## How to Run

1. **Clone and install dependencies:**
   ```bash
   git clone https://github.com/ThisIsAkshansh/genzvault.git
   cd genzvault
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

3. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```
