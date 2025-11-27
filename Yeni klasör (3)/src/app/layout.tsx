import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '../components/Nav';

export const metadata: Metadata = {
  title: 'TraderPro',
  description: 'Eksper kripto yatırımcılarından birebir mentorluk alın.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-slate-950 text-slate-50 antialiased">
        <div className="background-grid" aria-hidden />
        <Nav />
        <main className="relative mx-auto w-full max-w-5xl px-4 pb-16 pt-10">{children}</main>
      </body>
    </html>
  );
}
