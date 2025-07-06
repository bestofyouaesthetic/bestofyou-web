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


