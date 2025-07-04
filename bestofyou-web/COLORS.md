# Brand Colors

This document outlines the official color scheme for the Best of You Aesthetic website.

## Primary Brand Colors

### 1. Face Shape
- **Hex**: `#C7B78B`
- **Usage**: Accents, highlights, and interactive elements
- **Description**: A warm goldy beige tone that represents elegance and warmth

### 2. "Best of You" Text
- **Hex**: `#7A4D32`
- **Usage**: Main heading text
- **Description**: A rich, dark brown with gold undertones, providing a sophisticated and premium feel

### 3. "AESTHETIC" Text
- **Hex**: `#5F5F5F`
- **Usage**: Subheading text
- **Description**: A neutral gray that provides contrast while maintaining elegance

## Implementation

These colors are available as Tailwind CSS utility classes:

- `text-brand-face` - For the face shape/accent color
- `text-brand-best` - For the main heading text
- `text-brand-aesthetic` - For subheadings

## Design Tokens

For programmatic access to these colors, import them from `@/design/tokens`:

```typescript
import { colors } from '@/design/tokens';

// Access colors like this:
const faceColor = colors.brand.face;       // #C7B78B
const bestColor = colors.brand.best;       // #7A4D32
const aestheticColor = colors.brand.aesthetic; // #5F5F5F
```

## Color Usage Guidelines

1. **Consistency**: Always use these exact color values to maintain brand consistency
2. **Accessibility**: Ensure sufficient contrast between text and background colors
3. **Hierarchy**: Use the colors to establish visual hierarchy in your designs
4. **Hover States**: For interactive elements, use the brand face color for hover states

## Updating Colors

To update these colors:

1. Modify the values in `tailwind.config.js`
2. Update the documentation in this file
3. Test across different devices and screen sizes to ensure readability
4. Update any hardcoded color values in components
