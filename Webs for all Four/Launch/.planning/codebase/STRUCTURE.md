# STRUCTURE.md

> Directory layout and file organization
> Date: 2026-05-09

## Directory Layout

```
Launch/
├── index.html           # Main HTML file
├── script.js            # JavaScript functionality
├── config.js           # Centralized configuration
├── style.css           # Main styles
├── stats-styles.css    # Stats-specific styles
├── images/             # Local image assets
│   ├── gym-trainer-1.jpg
│   ├── gym-trainer-2.jpg
│   ├── gym-trainer-3.jpg
│   ├── gym-equipment.jpg
│   ├── gym-treadmill.jpg
│   ├── gym-interior.jpg
│   └── gym-training.jpg
└── .planning/         # Project planning docs
    └── codebase/
```

## File Inventory

| File | Lines | Purpose |
|------|-------|---------|
| `index.html` | 625 | Main HTML structure |
| `script.js` | 63 | DOM manipulation, events |
| `config.js` | 108 | Gym configuration data |
| `style.css` | 1879 | Main CSS styles |
| `stats-styles.css` | 146 | Stats, video, trust badge styles |
| `images/*` | 7 images | Gym photos and equipment |

## Key File Locations

### HTML Structure
- **Sections**: Lines 39-503 in `index.html`
- **Modals**: Lines 506-572 in `index.html`
- **Footer**: Lines 575-620 in `index.html`

### CSS Organization
- **Root variables**: `style.css` lines 1-13
- **Layout/sections**: `style.css` lines 266-1100
- **Popups/modals**: `style.css` lines 1250-1399
- **Responsive**: `style.css` lines 390-1573

### JavaScript
- **Event listeners**: `script.js` lines 1-46
- **WhatsApp updates**: `script.js` lines 48-56
- **Config application**: `script.js` lines 58-63

## Naming Conventions

### CSS Classes
- BEM-inspired naming: `.section-name`, `.section-name__element`
- Modifier pattern: `.card`, `.card--featured`
- State classes: `.hidden`, `.active`, `.revealed`

### JavaScript Functions
- `camelCase` naming: `updateWhatsAppLinks()`, `applyConfig()`
- Popup functions: `closePopup()`, `submitLeadForm()`

## Static Assets

### Images (`images/`)
- Local images for trainers, equipment, interior
- External Unsplash image for hero background
- Image paths mixed: relative (`./images/`, `images/`, `images/`)

### CDN Assets
- Google Fonts: Loaded in `<head>`
- Font Awesome: Loaded in `<head>`
