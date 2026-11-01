import Link from 'next/link';

export const metadata = {
  title: 'Dispatches | The Living Model',
  description: 'Debunking common economic fallacies through the lens of the fiat structure.',
};

export default function Dispatches() {
  const dispatches = [
    { 
      href: '/the-stolen-future', 
      title: 'Featured Story: The Stolen Future', 
      desc: 'A 2.5-minute animated video and audio narrative following Maya (31) uncovering the anatomy of generational complicity.' 
    },
    { 
      href: '/dispatches/the-salt-pot', 
      title: 'Dispatch 01: The Salt Pot', 
      desc: 'Debunking the "Lost Money" myth of the 2008 GFC. Why rising house prices are merely a function of more currency chasing static assets.' 
    },
    {
      href: '/dispatches/output-vs-productivity', 
      title: 'Dispatch 02: Output vs. Productivity', 
      desc: 'Why "GDP Growth" does not mean your country is actually improving, and how the political class uses brute-force inputs to mask a dying economic engine.' 
    },
    {
      href: '/dispatches/the-call-to-action', 
      title: 'Dispatch 03: The Call to Action', 
      desc: 'The immediate political mobilizing steps required to orchestrate a transition away from the fiat debt engine.' 
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-5xl mx-auto px-8 py-20">
      
      <header className="mb-16 border-b border-white/10 pb-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-600 mb-6 font-outfit">
          Dispatches &<br/>Mental Models
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
          A collection of conversational deep-dives designed to debunk common economic fallacies and public misunderstandings using the core Living Model framework.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dispatches.map((dispatch) => (
          <Link 
            key={dispatch.href} 
            href={dispatch.href} 
            className="group p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-zinc-500/30 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-zinc-500 font-mono text-sm group-hover:text-zinc-300 transition-colors">Debunking Series</div>
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-zinc-500/20 transition-colors">
                <svg className="w-4 h-4 text-gray-400 group-hover:text-zinc-300 transition-colors transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-medium text-white mb-2 group-hover:text-zinc-300 transition-colors duration-300">{dispatch.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{dispatch.desc}</p>
          </Link>
        ))}
      </div>
      
    </div>
  );
}
