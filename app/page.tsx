import Link from 'next/link';
import MacroChart from './components/MacroChart';
import { 
  productivityWageDecouplingData, 
  productivityWageSeries, 
  productivityWageStats 
} from './data/macroDatasets';

export default function Home() {
  const modules = [
    { href: '/the-productivity-mirage', title: 'The Productivity Mirage', number: '01', desc: 'How artificially suppressed interest rates preserve zombie corporations and eliminate the biological necessity of economic clearing.' },
    { href: '/the-debt-cycle-necessity', title: 'The Debt Cycle Necessity', number: '02', desc: 'Why modern fiat currencies face diminishing marginal returns on debt and require geometric borrowing expansion to stave off depression.' },
    { href: '/the-housing-debt-vessel', title: 'The Housing Debt Vessel', number: '03', desc: 'How governments financialized shelter into the primary macroeconomic utility to absorb and warehouse national debt.' },
    { href: '/the-gdp-deception', title: 'The GDP Deception', number: '04', desc: 'Why headline aggregate GDP masks the Cantillon extraction of working-class purchasing power and asset inflation.' },
    { href: '/the-generational-betrayal', title: 'The Generational Betrayal', number: '05', desc: 'How a 40-year tailwind of declining rates created an accidental aristocracy that pulled the ladder up from their children.' },
    { href: '/the-defenses', title: 'The Defenses', number: '06', desc: 'Refuting Keynesian deflation panic with empirical proofs of patient capital reserves and the mathematical limits of tech deflation.' },
    { href: '/the-transition', title: 'The Transition', number: '07', desc: 'The inevitable end-state: institutional loss of credibility, extreme political polarization, and the historical mechanics of debt resets.' },
    { href: '/the-decentralized-escape', title: 'The Decentralized Escape', number: '08', desc: 'Bypassing the captured political apparatus through direct, cryptographically verified blockchain referenda.' }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Hero Section */}
      <section className="min-h-[80vh] flex flex-col justify-center max-w-5xl mx-auto px-8 py-20 border-b border-white/10">
        <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-sm font-medium tracking-wide mb-6 w-fit">
          The Origin & Architecture
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-600 mb-8 font-outfit leading-tight">
          Why is the <br/> economy breaking?
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed max-w-3xl">
          The stock market and house prices sit at historical records, yet the working class is poorer, more indebted, and more alienated than ever. The system feels rigged because it is—not through a cabal, but through the cold mathematical physics of fiat money.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/5 font-mono text-xs text-zinc-400">
          <div>
            <span className="block text-white text-base md:text-lg font-bold font-outfit">1971</span>
            Gold Window Severed
          </div>
          <div>
            <span className="block text-cyan-400 text-base md:text-lg font-bold font-outfit">+133%</span>
            Productivity vs Pay Gap
          </div>
          <div>
            <span className="block text-amber-400 text-base md:text-lg font-bold font-outfit">366%</span>
            US Debt-to-GDP Ratio
          </div>
          <div>
            <span className="block text-rose-400 text-base md:text-lg font-bold font-outfit">5.8x</span>
            Median Home Price / Income
          </div>
        </div>
      </section>

      {/* The 1971 Pivot */}
      <section className="max-w-4xl mx-auto px-8 py-24 border-b border-white/10">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-12 bg-gray-600 font-mono"></div>
          <span className="text-gray-500 font-mono text-sm tracking-widest uppercase">The Original Sin</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-semibold text-white mb-6 font-outfit">The 1971 Pivot: Severing Labor from Money</h2>
        
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          The pervasive disparity between financial asset valuations and real wages is not an accident of geography or an unfortunate political cycle; it is the direct mathematical result of abandoning hard money. On August 15, 1971, the United States unilaterally terminated the convertibility of the US dollar into gold, fundamentally breaking the feedback loop that governed human economics for centuries.
        </p>

        <p className="text-lg text-gray-300 leading-relaxed mb-8">
          Under a sound monetary regime, money functions as an immutable ledger of <em>completed human labor</em>. To acquire money, one had to produce physical value that someone else willingly purchased. By cutting currency loose from physical constraints, money transformed into an instrument of infinite political leverage—a creature of state decree that can be printed at zero marginal cost.
        </p>

        {/* Empirical Chart */}
        <MacroChart
          title="The Great Decoupling: US Worker Productivity vs. Real Hourly Compensation (1948–2024)"
          subtitle="From 1948 to 1971, wage growth tracked worker productivity with near-perfect correlation (98.2%). The instant the gold standard was abandoned in 1971, productivity continued its climb while median compensation flatlined—transferring trillions in economic value from labor to financial asset owners."
          type="divergence"
          data={productivityWageDecouplingData}
          series={productivityWageSeries}
          source="Economic Policy Institute (EPI) analysis of Bureau of Labor Statistics (BLS) data (2024)"
          sourceUrl="https://www.epi.org/productivity-pay-gap/"
          statCallouts={productivityWageStats}
          annotationLine={{
            label: '1971',
            text: '1971: Gold Window Closed',
            color: '#06b6d4'
          }}
          gapAnnotation={{
            seriesA: 'productivity',
            seriesB: 'compensation',
            label: 'The Wealth Extraction Wedge'
          }}
          themeColor="cyan"
        />

        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] mt-8">
          <h4 className="text-base font-semibold text-white mb-2 font-outfit">The Mechanics of the Extraction Wedge</h4>
          <p className="text-sm text-gray-400 leading-relaxed">
            Prior to 1971, productivity gains accrued directly to the workers who generated them via higher real purchasing power. Following 1971, the productivity gains were systematically captured by the owners of financial assets and real estate. The worker produced almost three times as much per hour in 2024 as in 1971, but received essentially the same real baseline wage. The surplus did not evaporate; it was absorbed by the debt-based financial apparatus.
          </p>
        </div>
      </section>

      {/* The Incentive Shift */}
      <section className="max-w-4xl mx-auto px-8 py-24 border-b border-white/10">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-12 bg-gray-600 font-mono"></div>
          <span className="text-gray-500 font-mono text-sm tracking-widest uppercase">The Managerial Class</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6 font-outfit">The New Incentive Structure</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          In this post-1971 architecture, the primary mandate of the modern democratic state underwent a silent, irreversible inversion. Governments no longer manage the <em>real economy</em> of goods, services, and human flourishing. To survive, they are structurally forced to manage the <em>financial debt engine</em> to prevent an existential sovereign solvency event.
        </p>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          Because total societal debt now exceeds 360% of GDP, the system cannot tolerate even a mild, natural recessionary clearing. A 3% dip in nominal GDP or a 20% deflation in housing values would instantly trigger mass defaults, freeze the commercial banking system, and bankrupt national treasuries.
        </p>
        <p className="text-lg text-gray-300 leading-relaxed p-6 rounded-xl bg-zinc-900/40 border border-zinc-700/50 text-zinc-200">
          When faced with the existential choice between allowing a painful but healthy debt clearing event or debasing the currency through fresh credit creation, the political and technocratic class is incentivized to choose inflation and rate suppression—<strong>every single time</strong>.
        </p>
      </section>

      {/* Featured Narrative Story Banner */}
      <section className="max-w-5xl mx-auto px-6 sm:px-8 py-10">
        <Link
          href="/the-stolen-future"
          className="group block p-8 rounded-3xl bg-gradient-to-r from-rose-950/30 via-zinc-900/60 to-purple-950/20 border border-rose-500/30 hover:border-rose-500/60 transition-all duration-300 relative overflow-hidden shadow-2xl hover:shadow-rose-950/30"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-rose-500/20 transition-all duration-500" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-widest text-rose-400 font-semibold">
                  Featured 2.5-Minute Narrative & Video Experience
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-outfit mb-3 group-hover:text-rose-200 transition-colors">
                The Stolen Future: An Anatomy of Complicity
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
                Follow Maya, a 31-year-old engineer earning in the top 15%, as she uncovers why forty years of mortgage debt stolen from the future made financial adulthood mathematically impossible for an entire generation.
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-3 self-start md:self-center px-5 py-3 rounded-2xl bg-rose-600 group-hover:bg-rose-500 text-white font-medium text-sm transition-all shadow-lg shadow-rose-900/40">
              <span>Watch Narrative</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </div>
        </Link>
      </section>

      {/* The Modules Gateway */}
      <section className="max-w-5xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-outfit">The Mechanics of Decay</h2>
          <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
            To understand why the working class is being crushed, we must trace how this structural shift metastasizes through interest rates, sovereign debt, real estate, metrics, generations, and politics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map((mod, i) => (
            <Link 
              key={mod.href} 
              href={mod.href} 
              className={`group p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300 ${i === 6 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-gray-500 font-mono text-sm group-hover:text-white transition-colors">Module {mod.number}</div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-medium text-white mb-2 group-hover:text-indigo-300 transition-colors duration-300">{mod.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{mod.desc}</p>
            </Link>
          ))}
        </div>
      </section>
      
    </div>
  );
}
