# STACK.md

> Codebase technology stack and dependencies
> Date: 2026-05-09

## Languages & Runtimes

- **HTML5** - Primary markup language
- **CSS3** - Styling (vanilla CSS with CSS custom properties)
- **JavaScript (ES6+)** - Client-side scripting

## Frontend Framework

- **None** - Vanilla HTML/CSS/JS implementation (no framework)

## External Dependencies (CDN)

| Library | Version | Purpose |
|---------|---------|---------|
| Google Fonts (Poppins) | 2.x | Typography |
| Font Awesome | 6.0.0-beta3 | Icons |

## Build Tools

- **None** - Static site, no build process required

## Configuration Files

- `config.js` - Centralized configuration for gym data

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox based layouts
- CSS Custom Properties (CSS Variables)

## Key Technical Decisions

1. **No framework** - Simple static site for fast loading and easy deployment
2. **CSS Variables** - Used for theming (`--primary-color`, `--background-color`, etc.)
3. **CDN-loaded assets** - Google Fonts and Font Awesome loaded from CDN
4. **Responsive design** - Mobile-first with CSS media queries
