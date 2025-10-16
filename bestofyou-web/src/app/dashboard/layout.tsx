import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Secretariat Dashboard | BestOfYou',
  description: 'Internal dashboard for managing links and accessing patient forms',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'none',
      'max-snippet': -1,
    },
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
