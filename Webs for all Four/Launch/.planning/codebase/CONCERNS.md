# CONCERNS.md

> Technical debt, known issues, and areas of concern
> Date: 2026-05-09

## High Priority

### 1. Placeholder Phone Numbers
- **Issue**: Phone numbers use `+919XXXXXXXXX` placeholder format
- **Locations**: `config.js`, `index.html`
- **Impact**: Forms and contact links won't work until real numbers added
- **Fix**: Replace with actual phone numbers

### 2. Exit Intent Popup
- **Issue**: Uses emoji (🏃‍♂️) which may not render consistently
- **Location**: `index.html` line 561
- **Impact**: Cross-browser consistency

### 3. CSS Syntax Error
- **Issue**: `style.css` line 1247 has `}` without opening block
- **Location**: `style.css` line 1239
- **Impact**: Parse warning in some tools, likely browser error recovery
- **Fix**: Add `@media (max-width: 480px) {` opening brace

### 4. CSS Duplication
- **Issue**: `.hero-content h1` and related styles appear twice in `style.css`
- **Locations**: Lines 299-304 and 416-424
- **Impact**: Maintenance difficulty
- **Fix**: Consolidate duplicate rules

## Medium Priority

### 5. No HTTPS Enforced
- **Issue**: Site can be served over HTTP
- **Impact**: Security warnings on some browsers
- **Fix**: Redirect HTTP to HTTPS at server level

### 6. Image Placeholder URLs
- **Issue**: Trainer photos use `via.placeholder.com` service
- **Location**: `style.css` line 593
- **Impact**: Broken images until replaced with real photos
- **Fix**: Add actual trainer photos to `images/` folder

### 7. Form Submissions
- **Issue**: Forms have no backend endpoint
- **Locations**: Contact form, lead capture forms
- **Impact**: Form submissions do nothing
- **Fix**: Connect to backend API or third-party service (Formspree, etc.)

### 8. Mixed Image Paths
- **Issue**: Image paths inconsistent: `./images/`, `images/`, `images/`
- **Location**: Various in `index.html` and `config.js`
- **Impact**: Potential broken links on different servers
- **Fix**: Standardize to relative paths without `./`

## Low Priority / Technical Debt

### 9. No Build Process
- **Issue**: No minification or bundling
- **Impact**: Larger file sizes, no code organization
- **Consider**: Simple build step if site grows

### 10. CSS Size
- **Issue**: `style.css` is 1879 lines, single file
- **Impact**: Maintenance difficulty
- **Consider**: Split into component files

### 11. No JavaScript Error Handling
- **Issue**: Script errors silently fail
- **Impact**: Debugging difficulty
- **Consider**: Add console error logging

### 12. No Analytics
- **Issue**: No tracking for visitor behavior
- **Impact**: No data on user engagement
- **Consider**: Add Google Analytics or privacy-friendly alternative

### 13. Google Maps Embed
- **Issue**: Static embed URL (may be outdated)
- **Location**: `index.html` lines 493-500, `config.js` line 19
- **Impact**: Map may show incorrect location
- **Fix**: Regenerate embed URL from Google Maps

### 14. Instagram Link
- **Issue**: `https://instagram.com/abcgym` may need updating
- **Location**: Multiple in `index.html`
- **Impact**: Broken link if username changes

### 15. No Lazy Loading JS
- **Issue**: All JavaScript loads synchronously
- **Impact**: Slight performance delay
- **Consider**: Defer non-critical scripts
