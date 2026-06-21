# Security System Bundle Builder

A multi-step bundle builder React prototype with a live review panel. Built with React 19, Vite, and Tailwind CSS v4.

## Run Instructions

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Architecture

### Tech Stack

- **React 19** — UI framework
- **Vite 8** — build tool
- **Tailwind CSS v4** — utility-first styling

### Structure

```
src/
├── components/
│   ├── ProductCard.jsx      # Individual product with variants, stepper, pricing
│   ├── ProductImage.jsx     # Image with emoji fallback for missing assets
│   ├── QuantityStepper.jsx  # Reusable +/- quantity control
│   ├── ReviewPanel.jsx      # Right sidebar with summary, totals, checkout
│   └── StepAccordion.jsx    # Collapsible step with header and product grid
├── context/
│   └── BundleContext.jsx    # Central state: quantities, totals, persistence
├── data/
│   └── products.json        # All product data, pricing, initial selections
├── App.jsx                  # Two-column layout, accordion orchestration
├── index.css                # Tailwind imports + theme tokens
└── main.jsx                 # Entry point
```

### Key Decisions

- **useReducer + Context** for state — lightweight, no external dependencies. Quantities are stored as a flat `{ variantId: count }` map.
- **Variant-level tracking** — each color variant has its own quantity. Switching a card's active variant changes which count the stepper edits, without affecting other variants.
- **Data-driven** — all products, steps, pricing, and initial selections come from `products.json`. No hardcoded per-product markup.
- **Emoji placeholders** — product images gracefully fall back to emoji icons when image files aren't available. Drop real PNGs into `public/images/` to replace them.

### Persistence

Clicking **"Save my system for later"** writes the full quantity map to `localStorage`. On next visit, it restores automatically.

### Responsiveness

- **Desktop**: Two-column layout — builder on left, sticky review panel on right. Camera cards in a 5-column grid.
- **Tablet**: Cards reflow to 2–3 columns, review panel stacks below.
- **Mobile**: Single column, all steps collapsed with "N selected" counts, review panel at bottom.
# e-com
