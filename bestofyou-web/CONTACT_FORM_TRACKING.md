# Contact Form Tracking Implementation

## Overview

The contact form now tracks the source path and button that led users to submit the form. This information is captured both in the Netlify form submission and in the notification function sent to the team.

## Tracking Data Captured

When a user submits the contact form, the following tracking information is automatically captured:

- **sourcePath**: The URL path where the user was when they accessed the contact form
- **sourceButton**: Identifier for the specific button/link that led to the contact form
- **referrer**: The previous page the user came from (document.referrer)
- **timestamp**: When the form was submitted

## How It Works

### 1. URL Parameters
Users can be directed to the contact form with tracking parameters:
```
/de/kontakt?source=appointment-button
/de/kontakt?source=mobile-menu-contact
```

### 2. Automatic Detection
The `ContactFormTracker` component automatically:
- Extracts URL parameters when the contact page loads
- Detects the current path
- Passes this information to the `ContactForm` component

### 3. Form Submission
When the form is submitted, tracking data is included in:
- Netlify form fields (for form management)
- Notification function payload (for team notifications)

## Tracking Sources

The following tracking sources have been implemented:

| Source ID | Description | Usage |
|-----------|-------------|-------|
| `header-contact` | Contact link in header navigation | Not yet implemented |
| `footer-contact` | Contact link in footer | Not yet implemented |
| `mobile-menu-contact` | Contact link in mobile menu | ✅ Implemented |
| `hero-cta` | CTA button in hero sections | Not yet implemented |
| `appointment-button` | "Termin Buchen" buttons | ✅ Implemented |
| `treatment-page-cta` | CTA buttons on treatment pages | Not yet implemented |
| `price-page-cta` | CTA buttons on price pages | Not yet implemented |
| `vip-form-redirect` | Redirect from VIP subscription form | Not yet implemented |
| `direct-access` | Direct access to contact page | ✅ Default fallback |

## Usage Examples

### 1. Creating Tracked Links
```typescript
import { createContactUrl, TRACKING_SOURCES } from '@/util/tracking';

// In a component
const contactUrl = createContactUrl('de', { 
  source: TRACKING_SOURCES.HERO_CTA 
});
// Result: /de/kontakt?source=hero-cta
```

### 2. Using with Next.js Link
```tsx
import Link from 'next/link';
import { createContactUrl, TRACKING_SOURCES } from '@/util/tracking';

<Link href={createContactUrl(lang, { source: TRACKING_SOURCES.TREATMENT_PAGE_CTA })}>
  Termin vereinbaren
</Link>
```

### 3. Button with Tracking
```tsx
<button 
  onClick={() => {
    window.location.href = createContactUrl('de', { 
      source: TRACKING_SOURCES.HERO_CTA 
    });
  }}
>
  Jetzt Kontakt aufnehmen
</button>
```

## Data Flow

1. **User clicks tracked button** → URL includes `?source=button-type`
2. **Contact page loads** → `ContactFormTracker` extracts parameters
3. **User fills form** → `ContactForm` receives tracking props
4. **Form submission** → Tracking data included in both:
   - Netlify form submission
   - Team notification email

## Form Data Structure

When submitted, the form includes these tracking fields:

### Netlify Form Fields
```
sourcePath: /de/behandlungen/botox
sourceButton: treatment-page-cta
referrer: https://example.com/previous-page
timestamp: 2024-01-15T10:30:00.000Z
```

### Notification Function Payload
```json
{
  "name": "Max Mustermann",
  "email": "max@example.com",
  "phone": "+49 123 456789",
  "message": "Ich interessiere mich für eine Beratung",
  "lang": "de",
  "sourcePath": "/de/behandlungen/botox",
  "sourceButton": "treatment-page-cta",
  "referrer": "https://example.com/previous-page",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Testing

To test the tracking:

1. Visit a treatment page
2. Click a button that should have tracking (like "Termin Buchen")
3. Fill and submit the contact form
4. Check the browser's network tab for the form submission
5. Look for the tracking fields in the request payload

## Future Enhancements

- Add tracking to hero section CTAs
- Implement tracking for treatment page buttons
- Add tracking to footer contact links
- Create analytics dashboard for tracking data
- Implement A/B testing for different CTA variations
