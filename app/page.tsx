import Link from 'next/link';

export default function Home() {
  const modules = [
    { href: '/the-productivity-mirage', title: 'The Productivity Mirage', number: '01', desc: 'How low interest rates functionally suppress genuine economic fitness.' },
    { href: '/the-debt-cycle-necessity', title: 'The Debt Cycle Necessity', number: '02', desc: 'Why the fiat economy is trapped into geometric debt expansion.' },
    { href: '/the-housing-debt-vessel', title: 'The Housing Debt Vessel', number: '03', desc: 'How governments utilize housing to warehouse macroeconomic debt.' },
    { href: '/the-gdp-deception', title: 'The GDP Deception', number: '04', desc: 'Why aggregate GDP masks the decay of the working class.' },
    { href: '/the-generational-betrayal', title: 'The Generational Betrayal', number: '05', desc: 'The unbridgeable wealth chasm between asset-owners and their children.' },
    { href: '/the-defenses', title: 'The Defenses', number: '06', desc: 'Addressing Keynesian fears and the limits of technological deflation.' },
    { href: '/the-transition', title: 'The Transition', number: '07', desc: 'The inevitable end-state: depression, political polarization, and conflict.' },
    { href: '/the-decentralized-escape', title: 'The Decentralized Escape', number: '08', desc: 'Bypassing the political class via direct blockchain referenda.' }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Hero Section */}
      <section className="min-h-[80vh] flex flex-col justify-center max-w-5xl mx-auto px-8 py-20 border-b border-white/10">
        <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-sm font-medium tracking-wide mb-6 w-fit">
          The Origin
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-600 mb-8 font-outfit leading-tight">
          Why is the <br/> economy breaking?
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed max-w-3xl">
          The stock market and house prices are at all-time highs, yet the working class is poorer than ever. The system feels rigged, but most cannot explain the mechanics of the rigging.
        </p>
      </section>

      {/* The 1971 Pivot */}
      <section className="max-w-4xl mx-auto px-8 py-24 border-b border-white/10">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-12 bg-gray-600 font-mono"></div>
          <span className="text-gray-500 font-mono text-sm tracking-widest uppercase">The Original Sin</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6 font-outfit">The 1971 Pivot</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          This disparity is not an accident or a conspiracy; it is the mathematical result of abandoning hard money. In 1971, the world shifted off the Gold Standard, fundamentally altering the physics of the global economy. 
        </p>
        <p className="text-lg text-gray-300 leading-relaxed">
          By severing currency from a physical anchor, governments removed the ultimate constraint on spending and debt creation. Money was no longer a representation of completed human labor; it became an instrument of endless political leverage.
        </p>
      </section>

      {/* The Incentive Shift */}
      <section className="max-w-4xl mx-auto px-8 py-24 border-b border-white/10">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-12 bg-gray-600 font-mono"></div>
          <span className="text-gray-500 font-mono text-sm tracking-widest uppercase">The Managerial Class</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6 font-outfit">The New Incentive Structure</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          In this new fiat structure, the government's primary mandate shifted. They no longer manage the <em>real economy</em> for the benefit of the citizens. To survive, they must manage the <em>financial economy</em> to keep the debt engine from collapsing.
        </p>
        <p className="text-lg text-gray-300 leading-relaxed">
          Survival in a fiat system demands prioritizing the preservation of the debt structure over the prosperity of the individual worker. When faced with the choice between a healthy clearing event or inflating away the debt, the political class is incentivized to choose inflation—every single time.
        </p>
      </section>

      {/* The Modules Gateway */}
      <section className="max-w-5xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-outfit">The Mechanics of Decay</h2>
          <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
            To understand how this structural shift destroyed the working class, we must examine its mechanical symptoms. The Living Model breaks this down into 7 sequential modules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map((mod, i) => (
            <Link 
              key={mod.href} 
              href={mod.href} 
              className={`group p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:shadow-2xl hover:shadow-cyan-500/5 transition-all duration-300 ${i === 6 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-gray-500 font-mono text-sm group-hover:text-white transition-colors">Module {mod.number}</div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-medium text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300">{mod.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{mod.desc}</p>
            </Link>
          ))}
        </div>
      </section>
      
    </div>
  );
}
