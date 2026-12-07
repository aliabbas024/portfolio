# Ali Abbas · portfolio

A one-page portfolio built with React and Vite. Dark theme, an uneven (asymmetric) layout,
light CSS 3D (the hero cards and project stats turn toward the mouse), and it works at
every screen size from 320px phones to wide desktops.

## 1. Fill in your details

Everything you see on the site comes from **one file: `src/content.js`**. Search it for
`FILL IN` and replace each one:

- `location`: your city
- `email`: when you add it, the contact form and copy button appear
- `linkedin`: your LinkedIn profile link
- `resume`: put `resume.pdf` in the `public` folder, then write `'/resume.pdf'`
- `ABOUT`: a second paragraph about you
- `TIMELINE`: your degree, university and years
- `PROJECTS`: copy the Dugout block for each other project you have done

## 2. Run it on your computer

```powershell
npm install
npm run dev
```

Then open the link it prints (http://localhost:5173).

## 3. Put it online (Vercel)

1. Create a **new** GitHub repo (for example `portfolio`) and push this folder to it
   (`node_modules` and `dist` are already ignored).
2. Go to vercel.com, sign in with GitHub, choose **Add New → Project**, and pick that repo.
3. Vercel detects Vite on its own. Click **Deploy**.
4. Copy the `...vercel.app` link and paste it in the class form next to your Dugout repo.

Every later `git push` redeploys the site automatically.

## What's inside

| File | What it is |
|---|---|
| `src/content.js` | All the words and links |
| `src/components/` | Header, Hero (3D stage), Work, About + skills, Background, Contact |
| `src/hooks/useTilt.js` | Mouse tilt for the 3D cards (mouse only, off for reduced motion) |
| `src/hooks/useReveal.js` | Sections fade and rotate in as you scroll |
| `src/index.css` | Colours, fonts (Clash Grotesk + Switzer) and layout |

Accessibility: skip link, visible keyboard focus, 44px minimum tap targets, and every
animation turns off when the device asks for reduced motion.
