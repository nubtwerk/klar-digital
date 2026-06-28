# Klar Digital — Design System

Source of truth for visual design. Calibrated from `brand-identity.md` and gstack design-taste methodology.

## Positioning

Scandinavian-clean agency site for Norwegian SMBs. Professional, direct, warm — never corporate-sloppy, never AI-template.

## Hard rules (anti-slop)

- No icon-in-colored-circle feature grids
- No centered-everything section layouts (left-align editorial by default)
- No decorative floating stat badges or blob gradients
- No cookie-cutter rhythm (hero → 3 cards → testimonials → CTA)
- Cards only when the card is the interaction (forms, selectable packages on `/tjenester`)
- One accent color (Signal Blue `#2563EB`); amber only for emphasis in headlines
- One job per section: one headline, one supporting line, one primary action

## Typography

- **Font:** Inter (client brand requirement)
- **Display:** 700 weight, tight tracking (`-0.02em`), line-height 1.05–1.15
- **Body:** 400/500, 16px minimum, line-height 1.6, max-width 65ch
- **Eyebrow:** 12px, uppercase, letter-spacing 0.08em, muted color

## Color

| Token | Hex | Use |
|-------|-----|-----|
| Navy | `#0F2B46` | Headlines, footer, hero backgrounds |
| Blue | `#2563EB` | Links, primary CTA only |
| Background | `#FAFBFC` | Page surface |
| Surface | `#F1F5F9` | Alternate sections |
| Muted | `#64748B` | Secondary text |
| Warm | `#F59E0B` | Single emphasis word per viewport max |

## Layout

- Max content width: 1280px
- Section padding: 96px desktop / 64px mobile
- Grid: prefer asymmetric splits (7/5, 2/3 + 1/3) over symmetric 3-column cards
- Spacing scale: 8px base (8, 16, 24, 32, 48, 64, 96)

## Components

- **Primary button:** filled blue, 44px min height, 8px radius
- **Secondary button:** outline navy
- **Lists / pricing rows:** border-separated rows, not card grids
- **Testimonials:** one featured quote, not three identical cards

## Motion

- Entrance: fade + 12px translate, 400ms ease-out
- Hover: color/shadow only — no scale on everything
- Respect `prefers-reduced-motion`
