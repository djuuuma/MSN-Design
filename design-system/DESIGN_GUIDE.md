# MSN Design — Design Guide

## Brand Identity
- **Business**: Custom printing on ceramics, glass, porcelain. Fused glass production.
- **Location**: Sarajevo, Bosnia & Herzegovina
- **Audience**: B2B (HoReCa, corporates, sports clubs), B2C (gifts, personal)
- **Tone**: Professional, warm, trustworthy, artisanal

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--color-paper` | `#F9F9F8` | Main background (warm off-white) |
| `--color-charcoal` | `#2D2D2A` | Primary text, footer bg, dark sections |
| `--color-action` | `#FF5A36` | CTAs, accents, links, active states |
| `--color-action-hover` | `#E04825` | Hover state for CTAs |
| Hero gradient accent 1 | `rgba(255, 90, 54, 0.15)` | Warm shape glow (action color at 15%) |
| Hero gradient accent 2 | `rgba(45, 45, 42, 0.12)` | Dark charcoal subtle shape |

**Rules:**
- Never use pure black or pure white
- Action color is always the single pop color — never use additional accent colors
- Dark sections use `--color-charcoal` as background with white/80 text
- Cards are always white with subtle shadow (`shadow-sm`) on stone-50 backgrounds

## Typography

| Role | Font | Weight | Usage |
|------|------|--------|-------|
| Body | Inter | 300–700 | All body text, forms, labels |
| Display | Outfit | 600–900 | h1–h6 headings |
| Script | Caveat | 400–700 | Decorative accents, section subtitles |

**Rules:**
- Hero h1: `text-5xl md:text-7xl font-bold tracking-tight`
- Section h2: `text-4xl font-bold`
- Card h3: `text-xl font-bold`
- Body text: `text-stone-600` on light bg, `text-white/80` on dark bg
- Script accents always use `-rotate-2` transform

## Spacing & Layout

- Max content width: `max-w-7xl` (1280px)
- Section padding: `py-24 px-6` (standard), `py-16 px-6` (compact)
- Card padding: `p-8`
- Card border radius: `rounded-2xl`
- Grid gaps: `gap-8` (cards), `gap-12` (large sections)

## Components

### Cards
```
bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow
```

### Buttons (Primary CTA)
```
bg-[var(--color-action)] hover:bg-[var(--color-action-hover)] text-white
px-8 py-4 rounded-full font-bold text-lg
transition-all transform hover:scale-105 shadow-lg cursor-pointer
```

### Buttons (Secondary / Outline)
```
border-2 border-[var(--color-charcoal)] text-[var(--color-charcoal)]
hover:bg-[var(--color-charcoal)] hover:text-white
px-8 py-4 rounded-full font-bold text-lg transition-all cursor-pointer
```

### Glass navbar
```css
background: rgba(255, 255, 255, 0.7);
backdrop-filter: blur(12px);
border: 1px solid rgba(255, 255, 255, 0.5);
```

### Marquee (client logos)
- CSS keyframe animation, 28s linear infinite
- Images: grayscale, opacity-70, hover → full color + opacity-100
- Mask-image fade on edges

## Animations
- **Enter**: `motion` initial `opacity:0, y:20` → animate `opacity:1, y:0`
- **Duration**: 0.6s default, stagger 0.1s between cards
- **Hover**: `transition-all` 150–300ms
- **Hero shapes**: Floating animation `y:[0,15,0]` over 12s
- **prefers-reduced-motion**: respect (use `motion` library's built-in handling)

## Iconography
- Library: **Lucide React** only
- Size: 20–28px for inline icons, 16px in footer
- Color: `text-[var(--color-action)]` on icon backgrounds
- Icon backgrounds: `bg-[var(--color-action)]/10 rounded-xl w-12 h-12 flex items-center justify-center`

## Image Guidelines
- Client logos: served from `/public/`, displayed in grayscale
- Portfolio photos: high-quality, warm lighting, showing finished products in context
- Hero: animated geometric shapes (not stock photography)
- All external images: `referrerPolicy="no-referrer"`

## SEO
- Language: `bs` (Bosnian)
- Title format: `MSN Design — [Page description]`
- Meta description: 160 chars max, in Bosnian
- Open Graph: image, title, description on every page
