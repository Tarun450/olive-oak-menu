# Premium Restaurant QR Menu - Design System

## Design Direction

**Style**: Modern Editorial Minimalism with Swiss influence  
**Mood**: Sophisticated, warm, premium, food-focused  
**Variance**: Low (3/10) - Centered, minimal  
**Motion**: Subtle (2/10) - Fast, purposeful transitions  
**Density**: Spacious (3/10) - Generous whitespace  

---

## Color Palette

### Light Mode (Primary)
| Role | Hex | Usage |
|------|-----|-------|
| Background | `#FAF8F5` | Warm off-white/cream base |
| Foreground | `#1A1A1A` | Deep charcoal text |
| Card | `#FFFFFF` | White cards for items |
| Card Foreground | `#1A1A1A` | Text on cards |
| Primary | `#6B5B4A` | Muted olive/earthy accent |
| Primary Light | `#8B7A6B` | Hover states |
| Secondary | `#C4A97E` | Warm gold accent |
| Muted | `#F0EDE8` | Subtle backgrounds |
| Muted Foreground | `#6B6B6B` | Secondary text |
| Border | `#E5E0D9` | Dividers, borders |
| Ring | `#6B5B4A` | Focus rings |

### Color Philosophy
- Warm cream background evokes premium paper/menu feel
- Deep charcoal provides excellent contrast without harsh black
- Muted olive/earthy primary feels organic and food-appropriate
- Warm gold secondary adds sophistication without being flashy

---

## Typography

### Font Pairing
- **Display/Headings**: Playfair Display SC (Small Caps) - Elegant, editorial, restaurant-appropriate
- **Body/UI**: Karla - Clean, readable, modern sans-serif

### Scale (Mobile-first)
| Element | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| Display (Restaurant Name) | 36px / 1.1 | 48px / 1.1 | 60px / 1.1 |
| H1 (Section Title) | 28px / 1.2 | 32px / 1.2 | 36px / 1.2 |
| H2 (Category) | 20px / 1.3 | 22px / 1.3 | 24px / 1.3 |
| H3 (Item Name) | 18px / 1.3 | 18px / 1.3 | 18px / 1.3 |
| Body Large | 16px / 1.6 | 16px / 1.6 | 16px / 1.6 |
| Body | 15px / 1.6 | 15px / 1.6 | 15px / 1.6 |
| Small | 13px / 1.5 | 13px / 1.5 | 13px / 1.5 |
| Price | 18px / 1.2 | 18px / 1.2 | 18px / 1.2 |
| Caption | 12px / 1.5 | 12px / 1.5 | 12px / 1.5 |

### Font Weights
- Playfair Display SC: 400 (regular), 700 (bold)
- Karla: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

---

## Spacing System

Base unit: 8px

| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 4px | Micro spacing |
| space-2 | 8px | Tight spacing |
| space-3 | 12px | Close elements |
| space-4 | 16px | Standard gap |
| space-5 | 20px | Comfortable gap |
| space-6 | 24px | Section inner padding |
| space-8 | 32px | Section spacing |
| space-10 | 40px | Large section spacing |
| space-12 | 48px | Hero spacing |
| space-16 | 64px | Major section breaks |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| radius-none | 0px | Sharp corners (editorial) |
| radius-sm | 4px | Small elements |
| radius-md | 8px | Cards, images |
| radius-lg | 12px | Larger cards |
| radius-full | 9999px | Pills, badges |

**Philosophy**: Minimal rounding - editorial aesthetic prefers clean lines

---

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| shadow-sm | `0 1px 2px rgba(0,0,0,0.04)` | Subtle depth |
| shadow-md | `0 4px 12px rgba(0,0,0,0.06)` | Cards on hover |
| shadow-lg | `0 8px 24px rgba(0,0,0,0.08)` | Modals, dropdowns |

**Philosophy**: Extremely subtle - paper-like, not floating

---

## Motion

| Token | Duration | Easing | Usage |
|-------|----------|--------|-------|
| motion-instant | 0ms | - | Immediate |
| motion-fast | 150ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover, tap |
| motion-base | 250ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Transitions |
| motion-smooth | 350ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Scroll reveal |
| motion-slow | 500ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Page transitions |

**Reduced Motion**: Respect `prefers-reduced-motion: reduce` - disable all non-essential animation

---

## Breakpoints

| Name | Width | Usage |
|------|-------|-------|
| Mobile | 320px - 639px | Base styles |
| Tablet | 640px - 1023px | `md:` prefix |
| Desktop | 1024px - 1279px | `lg:` prefix |
| Wide | 1280px+ | `xl:` prefix |

---

## Component Patterns

### Category Navigation
- Horizontal scroll on mobile with scroll-snap
- Visible scrollbar hint (fade gradient)
- Active state: underline + color change
- Touch-friendly: 48px min height

### Menu Item Card
- Image: 4:3 or 16:10 aspect ratio
- Image loads with blur-up placeholder
- Content: Name, Description, Price
- Price right-aligned, distinct styling
- Hover: subtle image scale (1.02), shadow elevation

### Hero Section
- Full-width background image with overlay
- Restaurant name + tagline
- Optional location
- Smooth scroll indicator

---

## Image Strategy

### Sources
- Use Unsplash/pexels with consistent styling
- All images: professional food photography
- Aspect ratios consistent per section

### Optimization
- WebP with JPEG fallback
- Multiple sizes: 400w, 800w, 1200w
- Lazy loading with IntersectionObserver
- Blur placeholder (base64, ~20px)

### Required Images (12+ items)
1. Starters (2-3)
2. Main Course (3-4)
3. Pizza (2)
4. Burgers (2)
5. Desserts (2)
6. Beverages (2)

---

## Data Structure

```json
{
  "restaurant": {
    "name": "string",
    "tagline": "string",
    "location": "string",
    "hours": "string",
    "phone": "string",
    "email": "string"
  },
  "categories": ["All", "Starters", "Main Course", "Pizza", "Burgers", "Desserts", "Beverages"],
  "menuItems": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "price": "string",
      "category": "string",
      "image": "string",
      "imageAlt": "string"
    }
  ]
}
```

---

## Accessibility Checklist

- [ ] Semantic HTML structure
- [ ] Heading hierarchy (h1 → h2 → h3)
- [ ] Color contrast ≥ 4.5:1
- [ ] Focus visible on all interactive elements
- [ ] Keyboard navigable
- [ ] Alt text for all images
- [ ] ARIA labels where needed
- [ ] Reduced motion respected
- [ ] Touch targets ≥ 44×44px

---

## Performance Targets

- LCP < 2.5s
- CLS < 0.1
- FID < 100ms
- Total JS < 30KB gzipped
- Critical CSS inlined
- Images optimized and lazy-loaded