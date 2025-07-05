import './globals.css';
import { ReactNode } from 'react';
import GitInfoMeta from '@/components/GitInfoMeta';

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <GitInfoMeta />
      {children}
    </>
  );
}
