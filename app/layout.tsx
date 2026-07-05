import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'THE SYSTEM — Player HUD',
  description: 'A gamified self-improvement dashboard.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-void text-slate-100 font-body min-h-screen">{children}</body>
    </html>
  );
}
