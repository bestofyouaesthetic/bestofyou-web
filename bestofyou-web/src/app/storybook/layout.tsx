import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Logo Component Storybook',
  description: 'Storybook for Logo component variants',
};

interface StorybookLayoutProps {
  children: ReactNode;
}

export default function StorybookLayout({ children }: StorybookLayoutProps) {
  return (
    <html lang="de">
      <head>
        <meta charSet="UTF-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, viewport-fit=cover, user-scalable=no"
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="font-sans bg-white min-h-screen">
        {children}
      </body>
    </html>
  );
} 