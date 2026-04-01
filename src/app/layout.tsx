import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ClaveID MVP',
  description: 'MVP de credenciales verificables para proceso laboral.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <main className="mx-auto min-h-screen max-w-5xl p-6">{children}</main>
      </body>
    </html>
  );
}
