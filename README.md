# Polymarket Forecast Lab

A premium, production-ready Next.js 15 landing page for Polymarket Forecast Lab.

## 🚀 Quick Start

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
polymarket-forecast-lab/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main landing page (all sections)
│   │   ├── layout.tsx        # Root layout with metadata
│   │   └── globals.css       # Global styles and theme
│   └── components/
│       ├── Metric.tsx        # Metric display component
│       ├── FeatureCard.tsx   # Feature card component
│       ├── FaqItem.tsx       # FAQ accordion item
│       ├── StepCard.tsx      # Step-by-step card
│       └── ComparisonCard.tsx # Comparison card component
├── README.md                 # This file
└── TODO.md                   # Customization checklist
```

## 🎨 Main Content Location

**All landing page content is in:** `src/app/page.tsx`

This file contains:
- Configuration (PODIA_CHECKOUT_URL at the top)
- All sections: Hero, Metrics, Features, Pricing, FAQ, Footer
- Component imports and structure

## ⚙️ Configuration

### Podia Checkout URL

**Location:** Top of `src/app/page.tsx`

```typescript
const PODIA_CHECKOUT_URL = "https://your-podia-checkout-url.com";
```

**To update:**
1. Open `src/app/page.tsx`
2. Find the `PODIA_CHECKOUT_URL` constant at the top
3. Replace with your actual Podia checkout URL
4. All CTA buttons will automatically use this URL

## 🎨 Design System

- **Background:** `#0B0E11` (dark slate)
- **Text Primary:** `slate-100`
- **Text Secondary:** `slate-300` / `slate-400`
- **Accent:** `emerald-400` / `emerald-300`
- **Borders:** `slate-800`

## 📦 Components

All reusable components are in `src/components/`:

- **Metric**: Displays a value and label (used in metrics strip)
- **FeatureCard**: Card with title, description, optional icon
- **FaqItem**: Accordion-style FAQ item with open/close state
- **StepCard**: Numbered step card for "How it works" section
- **ComparisonCard**: Comparison card with highlight option

## 🛠️ Customization

See `TODO.md` for a detailed checklist of customizable sections.

Common customizations:
- **Pricing:** Search for `$39` in `page.tsx`
- **Metrics:** Update values in the Metrics Strip section
- **Content:** All text content is in `page.tsx` - easy to find and edit
- **Colors:** Update Tailwind classes or modify `globals.css`

## 🚀 Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📝 Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 19**

## ✅ Features

- ✅ Fully responsive (mobile-first)
- ✅ Dark theme with premium aesthetics
- ✅ Smooth animations and transitions
- ✅ Accessible components
- ✅ SEO-optimized metadata
- ✅ No external dependencies (besides Next.js & Tailwind)
- ✅ Clean, maintainable code structure

## 📄 License

Private project - All rights reserved.
