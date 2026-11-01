import NotebookAudioPlayer from '../components/NotebookAudioPlayer';
import MacroChart from '../components/MacroChart';
import { 
  cantillonWedgeData, 
  cantillonWedgeSeries, 
  cantillonWedgeStats 
} from '../data/macroDatasets';

export const metadata = {
  title: 'Module 04: The GDP Deception | The Living Model',
  description: 'Why aggregate GDP is a mathematically deceptive scoreboard used by politicians to mask the structural decay of the working class.',
};

export default function Module04() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-6 sm:px-8 py-16 md:py-20">
      <header className="mb-12 border-b border-white/10 pb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-medium tracking-wide mb-6">
          Module 04
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The GDP Deception.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
          Why aggregate Gross Domestic Product is a mathematically deceptive scoreboard designed to conceal the Cantillon effect and the steady erosion of median purchasing power.
        </p>
      </header>

      {/* Core Premise & Full-Width Empirical Macro Chart */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4 text-white font-outfit">Core Premise</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          The primary scoreboard used by modern political administrations to declare economic health is Gross Domestic Product (GDP). However, aggregate GDP growth is a fundamentally deceptive metric. It calculates the gross velocity of fiat transactions, but deliberately obscures <em>who</em> captures that output. If a nation's top decile enriches itself by $5 Trillion through asset revaluations while the bottom 60% loses 10% of their real discretionary purchasing power, the official headline reads: <em>"Economy Expands 2.8%."</em>
        </p>

        {/* Empirical Macro Chart - Full Width */}
        <MacroChart
          title="The Cantillon Wedge: Asset Inflation vs Official CPI vs Real Wages (2000–2024)"
          subtitle="Tracking cumulative gains indexed to 2000 baseline (100). Financial liquidity flowed directly into equities (+465%) and housing (+232%), while real median weekly wages grew only 14% across nearly a quarter century."
          type="line"
          data={cantillonWedgeData}
          series={cantillonWedgeSeries}
          source="Federal Reserve FRED, S&P Dow Jones & Bureau of Labor Statistics (BLS)"
          sourceUrl="https://fred.stlouisfed.org/"
          statCallouts={cantillonWedgeStats}
          annotationLine={{
            label: '2021',
            text: '2021: Post-Pandemic M2 Wave',
            color: '#f43f5e'
          }}
          themeColor="rose"
        />
      </section>

      {/* Deep Dive & Audio Player Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative pt-12 border-t border-white/10">
        <div className="lg:col-span-12 xl:col-span-5 relative order-2 xl:order-1">
          <div className="sticky top-10">
            <NotebookAudioPlayer 
              title="Audio Overview: Module 04"
              audioSrc="" 
            />
            
            <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Key Takeaways</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <span className="text-rose-400 mt-0.5">01.</span>
                  <span><strong>The Cantillon Wedge:</strong> Since 2000, equity assets gained +465% and housing gained +232%, while real median wages inched up only +14%.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-rose-400 mt-0.5">02.</span>
                  <span><strong>The Fallacy of Aggregation:</strong> Aggregate GDP measures transaction volume, completely obscuring whether the gain was captured by the top 1% or the working majority.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-rose-400 mt-0.5">03.</span>
                  <span><strong>Two Paths of Inflation:</strong> Central bank credit directly fuels asset inflation (benefiting capital), while state deficits fuel general CPI (crushing labor).</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <div className="space-y-12">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-rose-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-rose-500/50 inline-block"></span>
                The Cantillon Effect Dissected
              </h3>
              <p className="leading-relaxed">
                In 1755, French-Irish economist Richard Cantillon articulated a profound truth: new money never enters an economy uniformly. It is injected at specific institutional nexus points—primary dealer investment banks, hedge funds, sovereign debt auctions, and defense conglomerates.
              </p>
              <p className="leading-relaxed mt-4">
                The early recipients of that new credit spend it at current, uninflated prices, acquiring real physical assets, prime commercial land, and blue-chip equities. As that liquidity ripples through secondary and tertiary channels into the real economy, it bids up everyday living costs. By the time new currency reaches the blue-collar worker in the form of a 3% wage increase, grocery, energy, insurance, and housing costs have risen 25%.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-rose-950/20 border border-rose-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.5)]"></div>
              <h3 className="text-2xl font-semibold mb-4 text-white flex items-center gap-3">
                <svg className="w-6 h-6 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                The Dual Paths of Inflation
              </h3>
              <p className="leading-relaxed text-gray-300 mb-4">
                Inflation is not a singular phenomenon; in a debt-engineered economy, it splits into two distinct operational vectors depending on the mechanism of money creation:
              </p>
              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-xl bg-black/30 border border-rose-500/20">
                  <strong className="text-white block mb-1">1. Central Bank Liquidity (Asset Inflation):</strong>
                  When central banks execute Quantitative Easing and suppress benchmark rates, money enters through financial collateral. This liquidity stays trapped inside the asset stratosphere—bidding up stocks, private equity, high-end real estate, and art. The upper 10% feels extraordinarily wealthy, creating aggregate paper GDP growth.
                </div>
                <div className="p-4 rounded-xl bg-black/30 border border-rose-500/20">
                  <strong className="text-white block mb-1">2. Government Fiscal Deficits (Consumer Inflation):</strong>
                  When central governments distribute direct stimulus checks, subsidies, and unfunded entitlement expansions, that cash circulates instantly into non-discretionary necessities (food, gasoline, utilities). This triggers consumer price inflation (CPI), punishing low-income earners who hold zero financial assets.
                </div>
              </div>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-rose-500/50 bg-black/20 text-rose-100/90 italic">
                Asset inflation enriches capital holders and boosts headline GDP; consumer inflation destroys wage laborers. Both are direct consequences of the fiat debt engine.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-rose-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-rose-500/50 inline-block"></span>
                The Suppressed Metric: Decile-Segmented GDP
              </h3>
              <p className="leading-relaxed">
                If governments were forced to publish an honest economic scoreboard, they would decommission aggregate GDP immediately. The true barometer of societal prosperity is <strong>Real Net Worth and Median Consumption per Capita, Segmented by Income Decile</strong>.
              </p>
              <p className="leading-relaxed mt-4">
                Under decile-segmented reporting, the data reveals an unmistakable structural reality: the top 10% have experienced unprecedented real capital compounding, while the bottom 50% have suffered forty years of purchasing power attrition. Aggregate GDP serves as a statistical smokescreen to prevent public recognition of that reality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
