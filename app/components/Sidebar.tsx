'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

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
    <nav className="w-80 border-r border-white/5 bg-[#0a0a0f] p-6 hidden lg:block sticky top-0 h-screen overflow-y-auto">
      <div className="mb-10">
        <h2 className="text-xl font-outfit font-bold text-white tracking-tight">The Living Model.</h2>
        <p className="text-xs text-gray-500 mt-1 tracking-widest uppercase">Macroeconomic Framework</p>
      </div>

      <div className="space-y-2">
        {links.map((link) => {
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
              <div className="text-xs opacity-60 mb-1">Module {link.number}</div>
              <div className="font-medium">{link.title}</div>
            </Link>
          );
        })}
      </div>

      <div className="mt-12 mb-4">
        <h3 className="text-xs font-semibold text-gray-500 tracking-widest uppercase">Dispatches</h3>
      </div>
      
      <div className="space-y-2">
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
              <div className="font-medium text-sm">{link.title}</div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
