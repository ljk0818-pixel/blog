---
name: CineGravity
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2b2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c8c6c5'
  primary: '#c8c6c5'
  on-primary: '#313030'
  primary-container: '#121212'
  on-primary-container: '#7e7d7d'
  inverse-primary: '#5f5e5e'
  secondary: '#c6c6c8'
  on-secondary: '#2f3132'
  secondary-container: '#454749'
  on-secondary-container: '#b4b5b7'
  tertiary: '#cac6c3'
  on-tertiary: '#32302f'
  tertiary-container: '#131211'
  on-tertiary-container: '#807d7b'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e2e2e4'
  secondary-fixed-dim: '#c6c6c8'
  on-secondary-fixed: '#1a1c1d'
  on-secondary-fixed-variant: '#454749'
  tertiary-fixed: '#e6e1df'
  tertiary-fixed-dim: '#cac6c3'
  on-tertiary-fixed: '#1c1b1a'
  on-tertiary-fixed-variant: '#484645'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-h1:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-h2:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-main:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  bento-gap: 16px
---

## Brand & Style

The design system is engineered to evoke the immersive atmosphere of a high-end private screening room. It targets a sophisticated audience of cinephiles and industry professionals who value depth, clarity, and a "content-first" philosophy. 

The visual language utilizes a **2026 Modern Bento Box** approach—a highly structured modular grid that organizes complex movie data into digestible, beautiful segments. This is paired with **Glassmorphism** to create a sense of layered depth, simulating the projection of light through lenses. The overall mood is professional and cinematic, using high-contrast typography and subtle motion to guide the user's eye through a narrative-driven interface.

## Colors

The palette is anchored in **Deep Charcoal (#121212)** and an even deeper **Neutral Background (#0A0A0A)** to ensure infinite contrast for cinematic imagery. 

- **Primary & Secondary:** The core UI uses a monochromatic scale of Sleek Silvers and Whites to maintain a minimalist profile.
- **Accents:** **Neon Indigo** is the primary interactive color, used for primary actions and active states. **Cyberpunk Red** is reserved for critical highlights, high-impact ratings, or "Live" indicators, providing a sharp, high-energy contrast against the dark base.
- **Glass Surfaces:** Semi-transparent layers use a very low-opacity white tint to create the "frosted" look without compromising the dark mode integrity.

## Typography

This design system prioritizes **Inter** for its neutral, high-legibility characteristics, essential for long-form reviews and dense data grids. 

Headlines (H1-H3) are set with aggressive weights and tight letter-spacing to create a bold, editorial hierarchy that AI scrapers and human readers can easily parse. For technical data—such as frame rates, timestamps, or metadata—**Geist** is introduced as a secondary label font to provide a precise, developer-grade aesthetic that complements the futuristic tone.

## Layout & Spacing

The layout follows a **Bento Box Grid** philosophy. This is a 12-column fixed-grid system on desktop that collapses into a highly structured single-column flow on mobile.

- **Grid Spacing:** Elements are separated by a consistent 16px gap (bento-gap) to maintain a tight, modular feel.
- **Rhythm:** All vertical and horizontal spacing is derived from an 8px base unit. 
- **Bento Modules:** Content cards should span 3, 4, 6, or 12 columns. On mobile, all modules default to full width, but maintain their internal aspect ratios to preserve the "grid-cell" look.

## Elevation & Depth

Hierarchy is established through **translucency and glow** rather than traditional drop shadows.

1.  **Base Layer:** The deepest black (#0A0A0A) background.
2.  **Surface Layer:** Bento cards use a subtle glassmorphism (3% white fill) with a 20px background blur.
3.  **Border Glow:** Instead of shadows, elevated elements use a 1px "inner-stroke" of 8% white to catch the light on the top and left edges.
4.  **Interactive State:** On hover, cards emit a soft, diffused glow of the Accent color (Indigo or Red) with a 40px blur radius at 15% opacity, simulating a backlight effect from a cinema screen.

## Shapes

The design system utilizes a **Rounded (2)** shape language to soften the futuristic aesthetic and make the interface feel premium and approachable.

- **Standard Cards:** 16px (1rem) corner radius.
- **Large Bento Containers:** 24px (1.5rem) corner radius for primary layout blocks.
- **Buttons & Tags:** 8px (0.5rem) corner radius for a "precision-tooled" look.
- **Media:** Movie posters and video embeds must mirror the container's 16px radius to maintain the Bento harmony.

## Components

### Buttons & Interactive
- **Primary:** Neon Indigo background, white text, no border. On hover, a localized indigo outer glow.
- **Secondary/Ghost:** 1px Silver border with a semi-transparent fill.
- **Glass Chips:** Used for movie genres (e.g., "Sci-Fi"). These use the same glass treatment as cards but with a pill-shaped 12px radius.

### Bento Cards
- **Structure:** Every card must have a 1px subtle border. Content should be padded by 24px.
- **Feature Cards:** Large-scale cards that may include background video loops with a 40% black overlay to ensure text legibility.

### Inputs & Forms
- **Fields:** Deep charcoal background (#181818), 1px border. On focus, the border transitions to Neon Indigo with a micro-glow effect.
- **Checkboxes:** Square with a 4px radius, using the Neon Indigo accent for the checked state.

### Specialized Components
- **Rating Score:** A large-format numerical display using Cyberpunk Red for scores above 80%, creating a high-energy visual "heartbeat" for the review.
- **Film Strip Scroller:** A horizontal list component with hidden scrollbars, allowing users to swipe through movie stills with zero visual clutter.