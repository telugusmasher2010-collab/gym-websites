# CONVENTIONS.md

> Code style, patterns, and conventions
> Date: 2026-05-09

## HTML Conventions

### Structure
- HTML5 semantic elements (`header`, `nav`, `section`, `footer`)
- Proper meta tags for SEO and social sharing
- Accessible ARIA labels on interactive elements

### Class Naming
- Lowercase with hyphens: `.hero-section`, `.nav-links`
- BEM-lite: `.section-title`, `.section-background`
- State indicators: `.hidden`, `.active`, `.featured`

### Attributes
- `id` used for anchor navigation targets
- `aria-label` on icon-only buttons/links
- `required` on form inputs

## CSS Conventions

### Variables (Custom Properties)
```css
:root {
  --primary-color: #e74c3c;
  --accent-color: #ff6b6b;
  --background-color: #0a0a0a;
  --text-color: #f0f0f0;
  --card-background: #151515;
}
```

### Formatting
- 2-space indentation
- Properties grouped by type (positioning, display, colors)
- Media queries at end of file (or inline with component)

### Selectors
- Element selectors for base styles
- Class selectors for components
- Nested selectors for contextual styling

### Responsive Pattern
```css
@media (max-width: 992px) { /* Tablet */ }
@media (max-width: 768px) { /* Mobile */ }
@media (max-width: 480px) { /* Small mobile */ }
```

## JavaScript Conventions

### Style
- ES6+ syntax (const, arrow functions)
- camelCase function names
- Event delegation where appropriate

### Event Handling
```javascript
document.addEventListener('DOMContentLoaded', () => {
    // Initialization
});
```

### DOM Queries
- `querySelector` for single elements
- `querySelectorAll` for multiple elements with iteration

## Error Handling

- No explicit error handling (static site, no async operations)
- Graceful degradation via CSS fallbacks
- Form validation via HTML5 `required` attribute

## Best Practices Observed

1. **SEO Meta tags** - Open Graph, Twitter cards, description, keywords
2. **Accessibility** - ARIA labels, semantic HTML, keyboard navigation
3. **Performance** - Lazy loading images (`loading="lazy"`), CDN assets
4. **Configuration separation** - `config.js` for easy customization
