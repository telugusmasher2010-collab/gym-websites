# ARCHITECTURE.md

> System design, patterns, and architecture
> Date: 2026-05-09

## Architecture Pattern

**Static Single-Page Application (SPA)**

- No routing or navigation between pages
- Single `index.html` with all content sections
- Smooth scroll navigation using anchor links (`#about`, `#membership`, etc.)

## Page Structure

```
index.html
├── Header (Navbar + Hero Section)
├── Stats Counter Section
├── Video Section
├── Trainers Section
├── Class Schedule Section
├── Membership/Pricing Section
├── Gallery Section
├── Testimonials Section
├── Transformations Section
├── CTA Section
├── FAQ Section
├── Contact Section
├── Modals (Lead capture, Free trial, Quote, Exit intent)
└── Footer
```

## Data Flow

```
config.js (static config)
    ↓
index.html (loads via <script>)
    ↓
script.js (DOMContentLoaded → applyConfig(), updateWhatsAppLinks())
    ↓
DOM Elements (dynamically updated)
```

## Key Patterns

### 1. Configuration-Driven Content
```javascript
// config.js
const gymConfig = {
    gymName: "ABC GYM",
    plans: { basic: {...}, standard: {...}, premium: {...} },
    trainers: [...],
    schedule: [...]
};
```
- Centralized configuration object
- Applied to DOM via `script.js:applyConfig()`

### 2. Popup/Modal System
- Overlay-based modals with `.popup-overlay` class
- Controlled via `hidden` class toggle
- Functions: `closePopup(id)`, `submitLeadForm(event, type)`

### 3. WhatsApp Link Updates
```javascript
// script.js
function updateWhatsAppLinks() {
    // Dynamically appends default message to wa.me links
}
```

## Entry Points

| Entry Point | Purpose |
|-------------|---------|
| `index.html` | Main entry - loads all CSS and JS |
| `config.js` | Configuration data |
| `script.js` | Interactive functionality |

## Responsive Breakpoints

| Breakpoint | Target |
|------------|--------|
| 1200px | Desktop |
| 992px | Tablet |
| 768px | Mobile landscape |
| 480px | Mobile portrait |

## Component Organization (CSS)

Sections defined in `style.css`:
- `.hero-section` - Hero with background image
- `.stats-section` - Animated counter stats
- `.trainers-section` - Trainer cards grid
- `.pricing-section` - Membership pricing cards
- `.gallery-section` - Image gallery
- `.contact-section` - Contact form + map
- `.popup-overlay` - Modal overlays
