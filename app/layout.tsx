// app/layout.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'My Blogging Project',
  description: 'A hardcoded blog built with Next.js and TypeScript',
};

// Define the type for the layout props (TypeScript feature!)
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
        
        {/* Shared Navbar */}
        <nav className="p-4 bg-gray-900 text-white flex justify-between items-center shadow-md">
          <Link href="/" className="font-bold text-2xl tracking-tight">
            MyBlog
          </Link>
          <div className="space-x-6 font-medium">
            <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
            {/* The about page doesn't exist yet, but the link is ready */}
            <Link href="/about" className="hover:text-gray-300 transition-colors">About</Link>
          </div>
        </nav>

        {/* Main Content Area (where individual pages get injected) */}
        <main className="flex-grow max-w-5xl mx-auto w-full p-8">
          {children}
        </main>

        {/* Shared Footer */}
        <footer className="p-6 bg-gray-900 text-white text-center">
          <p className="text-sm opacity-80">&copy; 2026 MyBlog Project. Built for practice.</p>
        </footer>

      </body>
    </html>
  );
}