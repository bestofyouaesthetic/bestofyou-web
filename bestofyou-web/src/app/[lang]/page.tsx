import { SUPPORTED_LANGUAGES } from '@/types/translations';

// This function tells Next.js which paths to pre-render at build time
export async function generateStaticParams() {
  return SUPPORTED_LANGUAGES.map(lang => ({
    lang,
  }));
}

export default async function Page() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 text-rose-600">
          Coming soon!
        </h1>
      </div>
    </div>
  );
}
