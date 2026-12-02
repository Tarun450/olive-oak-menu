# OLIVE & OAK — Premium Restaurant QR Menu

A production-quality, mobile-first digital restaurant menu designed to be opened by scanning a single QR code.

---

## Features

- **Mobile-first, fully responsive** — tested from 320px to 1440px
- **Real food photography** for every item (lazy-loaded, fast)
- **Horizontal scrollable category navigation** with sticky header + scroll-spy
- **Fully editable menu data** in one JSON file
- **High-resolution downloadable QR code** in the footer
- **Semantic HTML, accessible**, keyboard navigable, respects `prefers-reduced-motion`
- **Zero dependencies** — plain HTML, CSS, and JavaScript

---

## Project Structure

```
├── index.html          # Page structure
├── styles.css          # All styling (design tokens in :root)
├── app.js              # Rendering, navigation, QR code logic
├── data/
│   └── menu.json       # ← Edit this to change the menu
├── DESIGN_SYSTEM.md    # Design tokens & rationale
└── README.md
```

---

## Running Locally

No build step required. Any static server works:

```bash
# Option 1: using npx (no install)
npx serve .

# Option 2: using Python
python -m http.server 3000

# Option 3: using VS Code "Live Server" extension
```

Then open the URL it prints (e.g. `http://localhost:3000`).

---

## Editing the Menu

All restaurant info and menu items live in **`data/menu.json`**.

### Restaurant details

```json
"restaurant": {
  "name": "OLIVE & OAK",
  "tagline": "Seasonal Kitchen & Natural Wine",
  "location": "128 Merchant Street, Downtown",
  "hours": "Tue–Sat 17:00–22:00 • Sun 12:00–20:00 • Mon Closed",
  "phone": "+1 (555) 247-3891",
  "email": "hello@oliveandoak.example"
}
```

> **Note:** The large hero heading and footer name are currently set in `index.html`.
> The JSON fields above are the source data — wire them into the template if you
> want them fully dynamic.

### Categories

```json
"categories": ["All", "Starters", "Main Course", "Pizza", "Burgers", "Desserts", "Beverages"]
```

Add or remove entries. `"All"` is used for the initial active tab.

### Adding a menu item

Append an object to the `menuItems` array:

```json
{
  "id": "unique-slug",
  "name": "Dish Name",
  "description": "Short, appetising one-liner",
  "price": "$18",
  "category": "Starters",
  "image": "https://images.unsplash.com/photo-...?w=800&q=80",
  "imageAlt": "Describe the photo for screen readers"
}
```

**Rules:**
- `category` must exactly match an entry in the `categories` array (other than `"All"`).
- `image` can be an external URL **or** a local path like `images/my-dish.jpg`
  (put the file in an `images/` folder next to `index.html`).
- `price` is a plain string — use `$18`, `£18`, `18`, or even `$14 / $52` for a glass/bottle.

### Changing the hero image

Edit the `<img>` inside `.hero-bg` in `index.html`.

---

## QR Code

The footer QR code is generated **client-side at runtime** and encodes the
current page URL, so it always matches wherever the site is hosted.

- Click **Download QR** to save it as a high-resolution PNG (512×512).
- Scanning with any phone camera opens the menu directly.
- No ads, no tracking, no redirects.

Because it encodes the live URL, it works automatically after deployment — no
manual regeneration needed.

---

## Deployment

This is a static site, so any static host works.

**Vercel**
```bash
npm i -g vercel
vercel
```

**Netlify**
```bash
npm i -g netlify-cli
netlify deploy --prod
```

**GitHub Pages** — push the folder to a repo, then enable Pages in settings.

After deploying, open the live URL and use the **Download QR** button in the
footer to get the final QR code pointing at that URL.

---

## Customising the Design

Design tokens (colors, fonts, spacing, radii, shadows, motion) are defined as
CSS custom properties in the `:root` block at the top of `index.html`, with the
full rationale in `DESIGN_SYSTEM.md`.

**To rebrand:**
1. Change `--color-primary`, `--color-secondary`, `--color-bg`, `--color-fg`
2. Swap the Google Fonts `<link>` and the `--font-display` / `--font-sans` variables
3. Update `data/menu.json`

---

## Browser Support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge). Uses CSS Grid,
`aspect-ratio`, and native lazy loading — all supported since ~2019.

---

## License

Demo / portfolio project. Food photography via Unsplash.