import React from 'react';

interface CMSLayoutProps {
  children: React.ReactNode;
}

export default function CMSLayout({ children }: CMSLayoutProps) {
  return (
    <html lang="de">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>CMS - Best of You Aesthetic</title>
        <meta name="description" content="Content Management System for Best of You Aesthetic" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
