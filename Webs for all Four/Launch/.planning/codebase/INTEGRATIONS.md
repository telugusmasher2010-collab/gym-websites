# INTEGRATIONS.md

> External services and API integrations
> Date: 2026-05-09

## External Services

### Google Fonts
- **URL**: `https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700`
- **Purpose**: Typography (Poppins font family)
- **Load location**: `index.html` line 25-27

### Font Awesome
- **URL**: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css`
- **Purpose**: UI icons (social, navigation, etc.)
- **Load location**: `index.html` line 28-31

### Unsplash (Image CDN)
- **URL Pattern**: `https://images.unsplash.com/photo-1534438327276-14e5300c3a48`
- **Purpose**: Hero background image
- **Load location**: `style.css` line 268

### Google Maps Embed
- **URL**: `https://www.google.com/maps/embed?pb=...`
- **Purpose**: Gym location map in contact section
- **Load location**: `index.html` line 493-500

### WhatsApp API
- **URL Pattern**: `https://wa.me/919XXXXXXXXX`
- **Purpose**: Direct WhatsApp contact link
- **Locations**: `index.html` lines 35, 429, 448, 561, 597

### Instagram
- **URL**: `https://instagram.com/abcgym`
- **Purpose**: Social media link
- **Locations**: `index.html` lines 435, 454, 586, 604

## Third-Party Services Summary

| Service | Type | Purpose |
|---------|------|---------|
| Google Fonts | CDN | Typography |
| Font Awesome | CDN | Icons |
| Unsplash | CDN | Hero imagery |
| Google Maps | Embed | Location display |
| WhatsApp | API | Contact/lead capture |

## No Backend Integrations

This is a static frontend-only website with:
- No backend API calls
- No database connections
- No authentication providers
- Forms submit locally (no server endpoint configured)
