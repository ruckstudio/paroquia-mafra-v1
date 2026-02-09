
# Liturgical Accent System — Complete Audit & Refactor Plan

## Executive Summary

This audit covers **30+ files** with **764+ matches** for gold/yellow/accent patterns. The project uses a CSS variable-based token system (`--heritage-gold` → `--accent`) that is well-architected for a swap. The refactor can be done safely in phases without breaking existing UI.

---

## 1. Summary of Findings

| Metric | Count |
|--------|-------|
| Files with gold/accent usage | 30 files |
| Total accent-related class matches | 700+ |
| High-visibility locations | 15 components |
| UI components (ShadCN) affected | 12 |
| Risk areas (contrast concerns) | 4 |

### Top 10 Most Impactful Locations (by visibility)

1. **Homepage Hero** (`src/pages/Index.tsx`) — Primary CTA buttons, UNESCO badge, decorative lines
2. **Header CTA Button** (`src/components/layout/Header.tsx`) — Main navigation action
3. **Footer Logo & Links** (`src/components/layout/Footer.tsx`) — Brand identity, contact icons
4. **PageHero Component** (`src/components/PageHero.tsx`) — All internal page headers
5. **Mass Schedule Page** (`src/pages/liturgia/Horarios.tsx`) — Tab icons, highlight indicators
6. **Gallery Page** (`src/pages/paroquia/Galeria.tsx`) — Category filters, lightbox ring
7. **Temples Page** (`src/pages/paroquia/Templos.tsx`) — CTAs, contact links
8. **Admin Sidebar** (`src/components/admin/AdminSidebar.tsx`) — Active states, brand icon
9. **ShadCN Button** (`src/components/ui/button.tsx`) — outline/ghost hover states
10. **Breadcrumbs** (`src/components/Breadcrumbs.tsx`) — Link hover states

### Main Risk Areas (Contrast/Accessibility)

| Area | Risk | Notes |
|------|------|-------|
| Hero text over dark background | Medium | `text-accent` used for decorative elements |
| Footer on dark stone background | High | Icons using `text-accent` must remain visible |
| Active navigation states | Medium | `text-accent` on light background |
| Mass schedule highlight dots | Low | Small decorative indicators |

---

## 2. Findings Table — Detailed Audit

### A) Configuration Files

| File | Token/Variable | Current Value | Classification | Proposed Change |
|------|----------------|---------------|----------------|-----------------|
| `src/index.css` `:root` | `--accent` | `var(--heritage-gold)` | **Primary Accent** | → `var(--liturgical-accent)` |
| `src/index.css` `:root` | `--ring` | `var(--heritage-gold)` | Primary Accent | → `var(--liturgical-accent)` |
| `src/index.css` `.dark` | `--accent` | `var(--heritage-gold)` | Primary Accent | → `var(--liturgical-accent)` |
| `src/index.css` `.dark` | `--ring` | `var(--heritage-gold)` | Primary Accent | → `var(--liturgical-accent)` |
| `src/index.css` | `--sidebar-ring` | `var(--heritage-gold)` | Primary Accent | → `var(--liturgical-accent)` |
| `src/index.css` | `--heritage-gold` | `43 65% 55%` | **Secondary Brand** | Keep as `--brand-gold` |
| `tailwind.config.ts` | `heritage.gold.DEFAULT` | `hsl(var(--heritage-gold))` | Secondary Brand | Keep |
| `tailwind.config.ts` | `accent.DEFAULT` | `hsl(var(--accent))` | Primary Accent | Auto-maps to new token |

### B) Component Files — Accent Usage

| File | Component/Area | Current Classes | UI Element | Classification |
|------|----------------|-----------------|------------|----------------|
| **src/pages/Index.tsx** | Hero Badge | `bg-accent/20 text-accent border-accent/30` | UNESCO badge | Primary |
| **src/pages/Index.tsx** | Hero Ornament | `to-accent`, `text-accent` | Decorative lines, Church icon | Secondary Brand |
| **src/pages/Index.tsx** | Hero Title Subtitle | `text-accent` | "Mafra" text | Secondary Brand |
| **src/pages/Index.tsx** | Primary CTA | `bg-accent text-accent-foreground hover:bg-heritage-gold-light shadow-gold` | "Horários" button | Primary |
| **src/pages/Index.tsx** | Card Highlight | `border-accent shadow-gold ring-accent/20` | First mass card | Primary |
| **src/pages/Index.tsx** | Icons | `text-accent` | BookOpen, MapPin, Calendar, etc. | Primary |
| **src/pages/Index.tsx** | Links | `text-accent hover:text-accent` | Ghost buttons | Primary |
| **src/components/layout/Header.tsx** | Nav Active State | `text-accent` | Active menu items | Primary |
| **src/components/layout/Header.tsx** | CTA Button | `bg-accent text-accent-foreground hover:bg-heritage-gold-dark shadow-gold` | "Horários de Missas" | Primary |
| **src/components/layout/Header.tsx** | Mobile CTA | `bg-accent text-accent-foreground hover:bg-heritage-gold-dark` | Mobile menu CTA | Primary |
| **src/components/layout/Footer.tsx** | Logo Circle | `bg-accent text-accent-foreground` | Brand icon container | Secondary Brand |
| **src/components/layout/Footer.tsx** | Section Titles | `text-accent` | Footer section headers | Primary |
| **src/components/layout/Footer.tsx** | Contact Icons | `text-accent` | MapPin, Phone, Mail, Clock | Primary |
| **src/components/layout/Footer.tsx** | Links Hover | `hover:text-accent` | Footer navigation links | Primary |
| **src/components/layout/Footer.tsx** | Social Hover | `hover:bg-accent hover:text-accent-foreground` | Facebook, Instagram | Primary |
| **src/components/PageHero.tsx** | Badge | `bg-accent/20 text-accent border-accent/30` | Page badges | Primary |
| **src/components/PageHero.tsx** | Icon Container | `bg-accent/20 border-accent/30` | Hero icon circle | Primary |
| **src/components/PageHero.tsx** | Icon | `text-accent` | Page icon | Primary |
| **src/components/PageHero.tsx** | Decorative Lines | `to-accent/60` | Side gradients | Secondary Brand |
| **src/components/Breadcrumbs.tsx** | Link Hover | `hover:text-accent` | Breadcrumb links | Primary |
| **src/pages/liturgia/Horarios.tsx** | Notice Box | `bg-accent/10 border-accent/20` | Alert container | Primary |
| **src/pages/liturgia/Horarios.tsx** | Notice Icon | `text-accent` | Bell icon | Primary |
| **src/pages/liturgia/Horarios.tsx** | Card Icons | `text-accent` | Church, Info, Calendar icons | Primary |
| **src/pages/liturgia/Horarios.tsx** | Highlight Row | `bg-accent/5` | Featured mass rows | Primary |
| **src/pages/liturgia/Horarios.tsx** | Highlight Dot | `bg-accent` | Circular indicator | Primary |
| **src/pages/paroquia/Galeria.tsx** | Active Filter | `bg-accent text-accent-foreground hover:bg-accent/90` | Selected category | Primary |
| **src/pages/paroquia/Galeria.tsx** | Filter Hover | `hover:border-accent hover:text-accent` | Category buttons | Primary |
| **src/pages/paroquia/Galeria.tsx** | Image Badge | `bg-accent/90 text-accent-foreground` | Category overlay badge | Primary |
| **src/pages/paroquia/Galeria.tsx** | Lightbox Ring | `ring-accent` | Selected thumbnail | Primary |
| **src/pages/paroquia/Templos.tsx** | CTA Button | `bg-accent hover:bg-heritage-gold-dark` | "Ver Horários" button | Primary |
| **src/pages/paroquia/Templos.tsx** | Contact Links | `hover:text-accent` | Phone, email links | Primary |
| **src/pages/paroquia/Templos.tsx** | Icons | `text-accent` | Phone, Mail icons | Primary |
| **src/components/admin/AdminSidebar.tsx** | Brand Icon | `text-accent` | Church icon in sidebar | Secondary Brand |
| **src/components/admin/AdminSidebar.tsx** | Active Item | `bg-sidebar-accent` | Active nav state | Neutral (sidebar-specific) |
| **src/components/admin/homilias/AudioUploader.tsx** | Drag Active | `border-accent bg-accent/5` | Upload zone | Primary |
| **src/components/admin/homilias/AudioUploader.tsx** | Hover | `hover:border-accent` | Upload zone hover | Primary |
| **src/components/admin/homilias/AudioUploader.tsx** | Icon Active | `text-accent`, `bg-accent/20` | Upload icon | Primary |
| **src/pages/admin/pedidos/PedidoDetalhe.tsx** | Date Card | `border-accent/30 bg-accent/10` | Requested date highlight | Primary |
| **src/pages/admin/pedidos/PedidoDetalhe.tsx** | Calendar Icon | `text-accent` | Date icon | Primary |
| **src/components/ui/page-loading.tsx** | Spinner Container | `bg-accent/20` | Loading state | Primary |
| **src/components/ui/page-loading.tsx** | Icon | `text-accent` | Church loading icon | Primary |
| **src/components/home/HomeSkeletons.tsx** | Card Border | `border-accent/20` | Liturgy skeleton | Primary |

### C) ShadCN UI Components (Inherited Accent)

| File | Component | Affected State | Classification |
|------|-----------|----------------|----------------|
| `src/components/ui/button.tsx` | Button outline | `hover:bg-accent hover:text-accent-foreground` | Primary |
| `src/components/ui/button.tsx` | Button ghost | `hover:bg-accent hover:text-accent-foreground` | Primary |
| `src/components/ui/toggle.tsx` | Toggle outline | `hover:bg-accent hover:text-accent-foreground` | Primary |
| `src/components/ui/toggle.tsx` | Toggle on state | `data-[state=on]:bg-accent` | Primary |
| `src/components/ui/navigation-menu.tsx` | Trigger hover | `hover:bg-accent hover:text-accent-foreground` | Primary |
| `src/components/ui/navigation-menu.tsx` | Active state | `data-[active]:bg-accent/50` | Primary |
| `src/components/ui/dropdown-menu.tsx` | Item focus | `focus:bg-accent` | Primary |
| `src/components/ui/menubar.tsx` | Item states | `focus:bg-accent focus:text-accent-foreground` | Primary |
| `src/components/ui/context-menu.tsx` | Item states | `focus:bg-accent focus:text-accent-foreground` | Primary |

### D) CSS Utility Classes (`src/index.css`)

| Class | Current Definition | Classification |
|-------|-------------------|----------------|
| `.heritage-btn-accent` | `bg-accent hover:bg-heritage-gold-light` | Primary |
| `.heritage-link` | `text-accent hover:text-heritage-gold-dark` | Primary |
| `.liturgy-green` | `bg-liturgy-green/15 text-liturgy-green` | Liturgical (keep) |
| `.liturgy-purple` | `bg-liturgy-purple/15 text-liturgy-purple` | Liturgical (keep) |
| `.liturgy-red` | `bg-liturgy-red/15 text-liturgy-red` | Liturgical (keep) |
| `.liturgy-rose` | `bg-liturgy-rose/15 text-liturgy-rose` | Liturgical (keep) |

### E) Non-Accent Colors (Orange/Yellow in Dashboard)

| File | Classes | Purpose | Classification |
|------|---------|---------|----------------|
| `src/pages/admin/Dashboard.tsx` | `bg-orange-100 text-orange-600 border-orange-200` | Urgent request alerts | Neutral (semantic, keep as-is) |
| `src/pages/admin/Dashboard.tsx` | `bg-yellow-100 text-yellow-800 border-yellow-200` | Expiring notice alerts | Neutral (semantic, keep as-is) |

---

## 3. Proposed Token System

### New CSS Variables (to add in `src/index.css`)

```css
:root {
  /* Liturgical Accent - dynamically set based on liturgical season */
  --liturgical-accent: var(--liturgy-green); /* Default: Ordinary Time */
  --liturgical-accent-foreground: 0 0% 100%;
  
  /* Brand Gold - preserved for secondary/decorative use */
  --brand-gold: 43 65% 55%;
  --brand-gold-light: 43 70% 68%;
  --brand-gold-dark: 43 55% 42%;
  
  /* Swap accent to liturgical */
  --accent: var(--liturgical-accent);
  --ring: var(--liturgical-accent);
}
```

### New Tailwind Utilities (extend in `tailwind.config.ts`)

```typescript
colors: {
  brand: {
    DEFAULT: "hsl(var(--brand-gold))",
    light: "hsl(var(--brand-gold-light))",
    dark: "hsl(var(--brand-gold-dark))",
  },
  liturgical: {
    DEFAULT: "hsl(var(--liturgical-accent))",
    foreground: "hsl(var(--liturgical-accent-foreground))",
  }
}
```

### Mapping Table

| Old Token/Class | → New Token/Class | Notes |
|-----------------|-------------------|-------|
| `text-accent` (primary UI) | `text-accent` | Auto-maps via CSS var |
| `bg-accent` (primary UI) | `bg-accent` | Auto-maps via CSS var |
| `text-accent` (decorative) | `text-brand` | Manual refactor needed |
| `bg-heritage-gold-light` | `bg-brand-light` | Rename for clarity |
| `hover:bg-heritage-gold-dark` | `hover:bg-brand-dark` | Rename for clarity |
| `shadow-gold` | `shadow-brand` | Rename in tailwind config |

---

## 4. Step-by-Step Refactor Plan

### Phase 1: Token Infrastructure (No Visual Change)

**Goal:** Introduce new tokens while maintaining current appearance

- [ ] Add `--liturgical-accent` variable set to `var(--liturgy-green)` initially
- [ ] Add `--brand-gold*` aliases for heritage-gold tokens
- [ ] Add `brand` color scale in tailwind.config.ts
- [ ] Keep `--accent: var(--heritage-gold)` temporarily
- [ ] Deploy and verify no visual changes

### Phase 2: Classify & Tag Secondary Brand Usages

**Goal:** Identify and mark decorative gold that should NOT become liturgical

Locations to convert from `text-accent` to `text-brand`:
- [ ] Footer logo circle → `bg-brand`
- [ ] Hero ornamental lines → `to-brand`
- [ ] Hero "Mafra" subtitle → `text-brand`
- [ ] Admin sidebar church icon → `text-brand`
- [ ] PageHero decorative gradients → `to-brand/60`

### Phase 3: Update Hover States for Brand Colors

**Goal:** Replace hardcoded `heritage-gold-*` with `brand-*` classes

- [ ] Header CTA: `hover:bg-heritage-gold-dark` → `hover:bg-brand-dark`
- [ ] Index CTA: `hover:bg-heritage-gold-light` → `hover:bg-brand-light`
- [ ] Templos CTA: `hover:bg-heritage-gold-dark` → `hover:bg-brand-dark`
- [ ] Footer CTA buttons
- [ ] CSS utility classes in index.css

### Phase 4: Swap Accent Token Source

**Goal:** Point `--accent` to liturgical color

- [ ] Change `--accent: var(--heritage-gold)` → `--accent: var(--liturgical-accent)`
- [ ] Update `--ring` similarly
- [ ] Verify all Primary Accent usages now show liturgical color
- [ ] Test with different liturgical colors (green, purple, red, white, rose)

### Phase 5: Dynamic Liturgical Color System

**Goal:** Implement runtime color switching based on liturgical calendar

- [ ] Create `useLiturgicalColor()` hook or context
- [ ] Fetch liturgical color from API or calculate from date
- [ ] Apply as CSS custom property at root level
- [ ] Test all seasons

### Phase 6: Accessibility Verification

**Goal:** Ensure WCAG contrast compliance

- [ ] Test `liturgy-purple` on light backgrounds (contrast ratio)
- [ ] Test `liturgy-red` on light backgrounds
- [ ] Test white/rose on hero dark backgrounds
- [ ] Adjust `-foreground` tokens if needed per color
- [ ] Verify focus ring visibility for all colors

---

## 5. Technical Notes

### Why This Architecture Works

The project already uses CSS custom properties with the pattern:
```css
--accent: var(--heritage-gold);
```

This means changing ONE line swaps the entire accent system. Tailwind classes like `bg-accent`, `text-accent`, `border-accent` all resolve through `hsl(var(--accent))`.

### Files That Won't Need Changes

- Badge component (uses `bg-primary`, not accent)
- Form inputs (use `border-input`, `ring-ring`)
- Tabs component (uses `bg-background`, `shadow-sm`)
- Most ShadCN primitives (properly use semantic tokens)

### Potential Breaking Changes

| Change | Risk | Mitigation |
|--------|------|------------|
| Purple accent on light buttons | Low contrast | Add explicit foreground: white |
| White accent (Easter) | Invisible on light bg | Use off-white or gold outline |
| Rose accent | Might be too light | Test and adjust saturation |

---

## Checklist Summary

```text
[ ] Phase 1: Add token infrastructure (no visual change)
[ ] Phase 2: Refactor decorative gold to brand tokens
[ ] Phase 3: Update hover state classes
[ ] Phase 4: Swap --accent source to liturgical
[ ] Phase 5: Implement dynamic color system
[ ] Phase 6: Accessibility audit for all 5 liturgical colors
[ ] Final: Deploy and monitor for regressions
```
