'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu when the route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const links = [
    { href: '/', title: 'Home', number: '00', color: 'gray' },
    { href: '/the-productivity-mirage', title: 'The Productivity Mirage', number: '01', color: 'indigo' },
    { href: '/the-debt-cycle-necessity', title: 'The Debt Cycle Necessity', number: '02', color: 'purple' },
    { href: '/the-housing-debt-vessel', title: 'The Housing Debt Vessel', number: '03', color: 'emerald' },
    { href: '/the-gdp-deception', title: 'The GDP Deception', number: '04', color: 'rose' },
    { href: '/the-generational-betrayal', title: 'The Generational Betrayal', number: '05', color: 'amber' },
    { href: '/the-defenses', title: 'The Defenses', number: '06', color: 'blue' },
    { href: '/the-transition', title: 'The Transition', number: '07', color: 'red' },
    { href: '/the-decentralized-escape', title: 'The Decentralized Escape', number: '08', color: 'teal' },
    { href: '/the-stolen-future', title: 'The Stolen Future (Story)', number: '★', color: 'rose' },
    { href: '/presentation', title: 'Slideshow Presentation', number: '09', color: 'cyan' },
  ];

  const dispatchLinks = [
    { href: '/dispatches', title: 'All Dispatches', color: 'zinc' },
    { href: '/dispatches/the-salt-pot', title: 'The Salt Pot', color: 'zinc' },
    { href: '/dispatches/output-vs-productivity', title: 'Output vs. Productivity', color: 'zinc' },
    { href: '/dispatches/the-call-to-action', title: 'The Call to Action', color: 'orange' }
  ];

  return (
    <div className="lg:hidden">
      {/* Mobile Top Bar */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5 z-40 flex items-center justify-between px-6">
        <Link href="/" className="font-outfit font-bold text-white tracking-tight">
          The Living Model.
        </Link>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 -mr-2 text-gray-400 hover:text-white"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Full Screen Slide-out Drawer */}
      <div 
        className={`fixed inset-0 bg-[#0a0a0f] z-30 transition-transform duration-300 ease-in-out pt-20 px-6 pb-6 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8">
          <p className="text-xs text-gray-500 tracking-widest uppercase">Macroeconomic Framework</p>
        </div>

        <div className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href}
                href={link.href}
                className={`flex items-center gap-4 w-full text-left px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? `bg-${link.color}-500/10 border border-${link.color}-500/20 text-${link.color}-300` 
                    : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                }`}
              >
                <div className="text-xs opacity-60 w-16">Mod {link.number}</div>
                <div className="font-medium text-[15px]">{link.title}</div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 mb-4 px-4">
          <h3 className="text-xs font-semibold text-gray-500 tracking-widest uppercase">Dispatches</h3>
        </div>
        
        <div className="space-y-1 mb-12">
          {dispatchLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href}
                href={link.href}
                className={`block w-full text-left px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? `bg-${link.color}-500/10 border border-${link.color}-500/20 text-${link.color}-300` 
                    : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                }`}
              >
                <div className="font-medium text-[15px]">{link.title}</div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
