import React from 'react';

export default function EditLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
        <title>Edit Mode - Best of You Ästhetik</title>
      </head>
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
