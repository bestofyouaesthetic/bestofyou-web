# Best of You Ästhetik - Website

This is the official website for Best of You Ästhetik, a medical aesthetics practice based in Bonn, Germany. The website supports multiple languages with a custom translation system.

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [ESLint](https://eslint.org/) - Code quality
- [Netlify Edge Functions](https://docs.netlify.com/edge-functions/overview/) - Geo-restriction and server-side validation


## Geo-Restriction

The VIP registration form is restricted to users from European countries. This is implemented using:

1. **Client-side detection**: Shows/hides the form based on the user's country
2. **Server-side validation**: Double-checks the country in the Netlify function
3. **Edge Functions**: Handles country detection at the CDN level

### Testing Geo-Restriction

To test the geo-restriction locally:

1. Start the development server:
   ```bash
   yarn dev
   ```

2. In another terminal, run the test script:
   ```bash
   node scripts/test-geo.js
   ```

This will test the API with different country headers and show the responses.

## Getting Started

1. Install dependencies:

```bash
yarn install
```

2. Run the development server:

```bash
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Node Version Management

This project uses [nvm](https://github.com/nvm-sh/nvm) (Node Version Manager) to ensure consistent Node.js versions across development environments.

### Setting up nvm

1. **Install nvm** (if not already installed):
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
   ```
   Or on macOS with Homebrew:
   ```bash
   brew install nvm
   ```

2. **Install the required Node.js version** (specified in .nvmrc):
   ```bash
   nvm install
   ```
   This will install the version specified in `.nvmrc` (20.18.0).

3. **Use the correct Node.js version** (if already installed):
   ```bash
   nvm use
   ```
   This will switch to the Node.js version specified in `.nvmrc`.

4. **Verify the Node.js version**:
   ```bash
   node --version
   ```
   Should output `v20.18.0` or similar.

## Project Structure

- `/src/app` - Application pages and layouts with `[lang]` routing
- `/src/components` - Reusable UI components
- `/src/translations` - Language translation files
- `/src/types` - TypeScript type definitions
- `/public` - Static assets

## Adding a New Language

To add support for a new language (e.g., Turkish):

1. **Update Supported Languages**
   Edit `src/types/translations.ts` and add the new language code to `SUPPORTED_LANGUAGES`:
   ```typescript
   export const SUPPORTED_LANGUAGES = ['de', 'ar', 'en', 'tr'] as const;
   ```

2. **Add Language Metadata**
   In the same file, add the language details to the `languages` object:
   ```typescript
   tr: {
     name: 'Turkish',
     nativeName: 'Türkçe',
     flag: '🇹🇷',
   }
   ```

3. **Add Translations**
   For each translation file in `/src/translations/`, add the new language's translations:
   ```typescript
   // Example in header.ts
   export const headerTranslations = {
     home: {
       de: 'Startseite',
       ar: 'الرئيسية',
       en: 'Home',
       tr: 'Ana Sayfa'  // New translation
     },
     // ... other keys
   };
   ```

4. **Update RTL Support (if needed)**
   If the language is RTL (like Arabic), update the RTL logic in `[lang]/layout.tsx`:
   ```typescript
   const isRTL = lang === 'ar' || lang === 'he'; // Add RTL languages here
   ```

5. **Test the New Language**
   - The language will automatically appear in the language switcher
   - Test all pages to ensure all content is properly translated
   - Verify layout and styling, especially for RTL languages

## Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn lint` - Run ESLint
- `yarn lint:fix` - Fix linting issues
- `yarn format` - Format all files with Prettier
- `yarn format:check` - Check formatting without making changes

## Translation Conventions

- Use `t()` function for all user-facing text
- Keep translation keys consistent across files
- Always provide all language variants when adding new keys
- Use `// prettier-ignore` for multi-line translation strings if needed

## Deployment

The site is configured for static export with `next export` and supports:
- Static HTML generation
- Language-specific routes (e.g., `/de/`, `/ar/`)

## Building for Production

```bash
yarn build
```

## License

Proprietary - 2025 Best of You Ästhetik GbR

---

# 🎨 Style Cheatsheet

## **Design Style: "Luxury Medical Aesthetics"**
*Sophisticated, warm, and professional with a focus on natural beauty and premium care*

---

## **🌈 Color Palette**

### **Primary Brand Colors**
- **Deep Reddish-Brown** `#683C27` - Main brand color, used for headers, text, and accents
- **Teal/Turquoise** `#00B4D8` - Secondary accent for buttons and highlights
- **Darker Goldy Beige** `#A89B6F` - Face shape color, used for links and accents

### **Supporting Colors**
- **Dark Brown/Goldy-Brown** `#7A4D32` - "Best of You" text color
- **Gray Tone** `#5F5F5F` - "AESTHETIC" text color
- **Deep Brown/Black** `#2C1810` - Used in gradients and dark elements

### **Background Colors**
- **Warm Cream** `#EFE7D9` - Main page background
- **Light Beige** `#E5D3AB` - VIP section background
- **Pure White** `#FFFFFF` - Content areas and cards

---

## **🎨 Color Usage Patterns**

### **Headers & Navigation**
- **Background**: `bg-gradient-brand` (gradient from `#2C1810` to `#683C27`)
- **Text**: White (`text-white`)
- **Accents**: `#A89B6F` for links and interactive elements

### **Main Content**
- **Primary Text**: `#683C27` (Deep Reddish-Brown)
- **Background**: `#EFE7D9` (Warm Cream)
- **Cards**: White with subtle borders

### **Interactive Elements**
- **Buttons**: `#00B4D8` (Teal) with white text
- **Links**: `#A89B6F` (Darker Goldy Beige)
- **Hover States**: Slightly darker variations

---

## **📐 Layout & Spacing**

### **Margins & Padding**
- **Container**: `max-w-6xl mx-auto px-6 md:px-4`
- **Mobile Top Spacing**: `pt-20` (5rem)
- **Desktop Top Spacing**: `pt-40` (10rem)

### **Typography Scale**
- **Hero Title**: `text-4xl md:text-5xl lg:text-6xl`
- **Hero Subtitle**: `text-2xl md:text-3xl lg:text-4xl`
- **Body Text**: `text-lg` to `text-xl`
- **Small Text**: `text-sm`

---

## **🎭 Visual Style Characteristics**

### **Aesthetic Direction**
- **Warm & Inviting**: Earth tones and cream backgrounds
- **Professional & Trustworthy**: Deep browns and structured layouts
- **Luxury & Premium**: Gold accents and sophisticated gradients
- **Natural & Organic**: Beige tones and smooth transitions

### **Design Principles**
- **Minimalist**: Clean layouts with plenty of white space
- **Hierarchical**: Clear typography scale and color hierarchy
- **Accessible**: High contrast ratios and readable fonts
- **Responsive**: Mobile-first approach with adaptive spacing

---

## **🔧 Technical Implementation**

### **Tailwind Classes**
```css
/* Primary Colors */
bg-[#683C27]          /* Deep Reddish-Brown */
text-[#683C27]        /* Primary Text */
bg-[#EFE7D9]          /* Warm Cream Background */
bg-[#E5D3AB]          /* Light Beige Section */

/* Gradients */
bg-gradient-brand     /* Header gradient */

/* Interactive */
text-brand-face       /* Link color */
bg-brand-secondary    /* Button background */
```

### **Font Stack**
- **Sans**: `Inter` with system fallbacks
- **Serif**: `Georgia` for headings and accents

---

## **🎯 Brand Personality**
- **Sophisticated**: Premium medical aesthetics
- **Trustworthy**: Professional color choices
- **Warm**: Inviting earth tones
- **Modern**: Clean, minimalist approach
- **Luxury**: Gold accents and premium feel

This style creates a **premium medical aesthetics brand** that feels both professional and approachable, perfect for a high-end aesthetic medicine practice! 🏥✨


