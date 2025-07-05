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
      {/* Hidden Netlify form for unsubscribe functionality */}
      <form name="unsubscribe" data-netlify="true" data-netlify-honeypot="bot-field" hidden>
        <input type="email" name="email" />
        <input type="hidden" name="form-name" value="unsubscribe" />
      </form>
      {children}
    </>
  );
}
