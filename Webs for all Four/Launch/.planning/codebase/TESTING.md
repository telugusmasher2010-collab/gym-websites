# TESTING.md

> Testing structure and practices
> Date: 2026-05-09

## Testing Status

**No formal test suite exists** - This is a static website with no testing framework.

## Manual Testing Checklist

### Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Functional Testing

#### Navigation
- [ ] Navbar links scroll to correct sections
- [ ] Mobile menu toggle works
- [ ] Smooth scroll behavior
- [ ] Logo link works

#### Forms
- [ ] Contact form validates required fields
- [ ] Lead capture popup appears after delay
- [ ] Free trial modal opens/closes
- [ ] Quote popup opens/closes
- [ ] Exit intent popup triggers on mouse leave

#### Interactive Elements
- [ ] WhatsApp links have default message appended
- [ ] Stats counter animation works
- [ ] Card hover effects
- [ ] Gallery image zoom on hover

#### Responsive
- [ ] Desktop view (1200px+)
- [ ] Tablet view (768px-992px)
- [ ] Mobile view (480px-768px)
- [ ] Small mobile (480px)

### Performance Testing
- [ ] Page load time < 3 seconds
- [ ] Images lazy load correctly
- [ ] No layout shifts during load

## Cross-Browser Considerations

| Feature | Browser Support |
|---------|-----------------|
| CSS Grid | IE 11 partial, all modern browsers full |
| CSS Flexbox | All modern browsers |
| CSS Custom Properties | IE not supported, all modern browsers |
| Smooth scroll | Chrome, Firefox, Edge; Safari needs fallback |
| Placeholder styling | Non-standard across browsers |

## Validation

### HTML Validation
- Run through W3C HTML Validator
- Check for unclosed tags
- Verify ARIA attributes

### CSS Validation
- Check for typos in property names
- Verify vendor prefixes where needed
- Test CSS Grid layouts

## QA Process

1. **Self-check** - Developer reviews own code
2. **Manual testing** - Browse site on multiple devices
3. **Client review** - Stakeholder testing before deployment
4. **Post-launch** - Monitor for user-reported issues

## Future Testing Improvements

If testing is added in the future:
- Consider Jest + Puppeteer for E2E testing
- Consider Lighthouse CI for performance regression
- Add automated responsive screenshot testing
