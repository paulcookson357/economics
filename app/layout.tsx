import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import Sidebar from './components/Sidebar';
import MobileMenu from './components/MobileMenu';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'The Living Model | Macroeconomic Thought',
  description: 'An interactive, developing macroeconomic framework',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="bg-[#050505] text-gray-200 font-sans antialiased min-h-screen selection:bg-indigo-500/30">
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/10 via-[#050505] to-[#050505] -z-10" />
        
        <div className="flex min-h-screen flex-col lg:flex-row">
          <MobileMenu />
          <Sidebar />
          <div className="flex-1 lg:pl-0 pt-16 lg:pt-0">
            {children}
          </div>
        </div>

      </body>
    </html>
  );
}
