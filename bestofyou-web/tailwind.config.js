/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1200px', // Increased from 1024px so iPad Pro (1024px) uses mobile layout
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Brand colors - defined in src/design/tokens.ts
        brand: {
          face: '#C7B78B', // Face Shape - goldy beige
          best: '#7A4D32', // "Best of You" - dark brown/goldy-brown matt
          aesthetic: '#5F5F5F', // "AESTHETIC" - gray tone
        },

        // System colors
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(222.2, 47.4%, 11.2%)',
          foreground: 'hsl(210, 40%, 98%)',
        },
        gold: {
          50: '#fff9e6',
          100: '#ffefb3',
          200: '#ffe680',
          300: '#ffdc4d',
          400: '#ffd31a',
          500: '#e6b800',
          600: '#b38f00',
          700: '#806600',
          800: '#4d3d00',
          900: '#1a1400',
        },
        beige: {
          50: '#f9f8f6',
          100: '#f2f0ec',
          200: '#e4e0d9',
          300: '#d6d0c6',
          400: '#c8c0b3',
          500: '#bab0a0',
          600: '#958a7d',
          700: '#6f685d',
          800: '#4a453e',
          900: '#25231f',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
      },
      // Custom container system for consistent alignment
      container: {
        center: true,
        padding: {
          DEFAULT: '1.5rem', // 24px
          sm: '1.5rem', // 24px
          lg: '1.5rem', // 24px
          xl: '1.5rem', // 24px
          '2xl': '1.5rem', // 24px
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1200px', // Match main breakpoint
          xl: '1280px',
          '2xl': '1536px',
        },
      },
    },
  },
  plugins: [],
};

/*
===============================================================================
CONTAINER USAGE GUIDELINES - ALWAYS REFERENCE THIS FOR NEW COMPONENTS!
===============================================================================

🎯 CONTAINER CLASSES AVAILABLE (defined in globals.css):

1. .container-content
   - Standard content container (max-w-7xl mx-auto px-6)
   - Use for: Most content sections, text that should align with header
   - Example: <div className="container-content py-16">

2. .container-content-wide  
   - Wide content with larger padding on large screens
   - Use for: Spacious layouts, hero sections needing more horizontal space
   - Example: <div className="container-content-wide py-16">

3. .container-content-narrow
   - Narrow content container (max-w-4xl mx-auto px-6)
   - Use for: Focused content, forms, testimonials
   - Example: <div className="container-content-narrow py-16">

4. .container-full
   - Full width with consistent padding (w-full px-6)
   - Use for: Background sections that extend to edges
   - Example: <div className="container-full py-16">

5. .container-full-bleed
   - Full viewport width (w-screen left-1/2 right-1/2 -mx-[50vw])
   - Use for: Background colors/images extending to viewport edges
   - Example: <div className="container-full-bleed bg-gray-100">

🎯 NEW: CONTAINER CLASSES WITH BUILT-IN VERTICAL SPACING:

6. .container-content-y-8
   - Standard container + py-8 (32px vertical spacing)
   - Use for: Compact sections, headers
   - Example: <section className="container-content-y-8 bg-white">

7. .container-content-y-12
   - Standard container + py-12 (48px vertical spacing)
   - Use for: Medium content sections
   - Example: <section className="container-content-y-12 bg-white">

8. .container-content-y-16
   - Standard container + py-16 (64px vertical spacing)
   - Use for: Standard content sections (most common)
   - Example: <section className="container-content-y-16 bg-white">

9. .container-content-y-20
   - Standard container + py-20 (80px vertical spacing)
   - Use for: Large content sections
   - Example: <section className="container-content-y-20 bg-white">

10. .container-content-y-24
    - Standard container + py-24 (96px vertical spacing)
    - Use for: Hero sections, major content blocks
    - Example: <section className="container-content-y-24 bg-white">

🚀 IMPLEMENTATION PATTERN:

✅ GOOD - Using new container system with built-in spacing:
<section className="container-content-y-16 bg-gray-100">
  <h2>Your Content</h2>
  <p>This will align perfectly with header</p>
</section>

✅ ALSO GOOD - Using container-content with custom spacing:
<section className="bg-gray-100">
  <div className="container-content py-16">
    <h2>Your Content</h2>
    <p>This will align perfectly with header</p>
  </div>
</section>

❌ AVOID - Old inconsistent approach:
<section className="bg-gray-100">
  <div className="max-w-7xl mx-auto px-6 py-16">
    <h2>Your Content</h2>
    <p>This works but isn't consistent with the system</p>
  </div>
</section>

📋 ALWAYS REMEMBER:
- Use .container-content-y-* for built-in vertical spacing (cleaner code)
- Use .container-content when you need custom vertical spacing
- Apply classes directly to <section> when possible to eliminate unnecessary divs
- Maintain consistent alignment with existing components
- Ensure mobile and desktop consistency
- Reference this file before creating new components!

===============================================================================
*/
