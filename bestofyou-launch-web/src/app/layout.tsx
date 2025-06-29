import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BestOfYou Aesthetic - Coming Soon",
  description: "BestOfYou Aesthetic - Opening September 1st, 2025 in Bonn, Germany. Join our exclusive VIP preview.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
