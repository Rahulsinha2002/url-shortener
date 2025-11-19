import { SessionProvider } from 'next-auth/react';
import './globals.css';

export const metadata = {
  title: 'URL Shortener',
  description: 'Shorten URLs with stats and QR codes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <nav className="bg-gray-800 text-white p-4 flex justify-between">
            <div>
              <a href="/" className="mr-4">Home</a>
              <a href="/dashboard">Dashboard</a>
            </div>
            <button onClick={() => window.location.href = '/api/auth/signin'}>Login</button>
          </nav>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}