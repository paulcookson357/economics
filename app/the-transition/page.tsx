import NotebookAudioPlayer from '../components/NotebookAudioPlayer';
import MacroChart from '../components/MacroChart';
import { 
  polarizationDebtData, 
  polarizationDebtSeries, 
  polarizationDebtStats 
} from '../data/macroDatasets';

export const metadata = {
  title: 'Module 07: The Transition | The Living Model',
  description: 'The inescapable end-state of the fiat debt engine: Depression, lack of political courage, and the historical inevitability of conflict.',
};

export default function Module07() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-6 sm:px-8 py-16 md:py-20">
      <header className="mb-12 border-b border-white/10 pb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium tracking-wide mb-6">
          Module 07
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Inevitable Transition.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
          When the fiat debt vessel shatters, the transition is not managed by academic economists; it is dictated by the historical gravity of political polarization and conflict.
        </p>
      </header>

      {/* Core Premise & Full-Width Empirical Macro Chart */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4 text-white font-outfit">Core Premise</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          Every long-term debt supercycle in human history eventually reaches its mathematical terminus. When debt service claims an unsustainable percentage of national income, and central banks have reduced interest rates to zero, the traditional policy levers break. The transition that follows is never peaceful or orderly, because the institutions tasked with managing it are the exact entities whose survival depends on denying its reality.
        </p>

        {/* Empirical Macro Chart - Full Width */}
        <MacroChart
          title="The Cycle of Instability: Sovereign Debt vs Populist Political Surge"
          subtitle="Funke, Schularick & Trebesch (American Economic Review) analyze 140 years of financial history across 20 advanced economies. As sovereign debt scales beyond 100% of GDP, voter support for extreme and populist political parties jumps sixfold as the moderate center fractures."
          type="line"
          data={polarizationDebtData}
          series={polarizationDebtSeries}
          source="Funke, Schularick & Trebesch (AER) & Jordà-Schularick-Taylor Macrohistory Database"
          sourceUrl="https://www.aeaweb.org/articles?id=10.1257/aer.20150570"
          statCallouts={polarizationDebtStats}
          annotationLine={{
            label: '2016',
            text: '2016: The Populist Inflection Wave',
            color: '#ef4444'
          }}
          themeColor="red"
        />
      </section>

      {/* Deep Dive & Audio Player Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative pt-12 border-t border-white/10">
        <div className="lg:col-span-12 xl:col-span-5 relative order-2 xl:order-1">
          <div className="sticky top-10">
            <NotebookAudioPlayer 
              title="Audio Overview: Module 07"
              audioSrc="" 
            />
            
            <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">The Historical Sequence</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <span className="text-red-400 mt-0.5">01.</span>
                  <span><strong>The Sunk Political Incentive:</strong> Modern democratic structures explicitly punish leaders who attempt debt reconciliation.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-400 mt-0.5">02.</span>
                  <span><strong>Credibility Exhaustion:</strong> Markets have learned to front-run central bank money creation, neutralizing its stimulative punch.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-400 mt-0.5">03.</span>
                  <span><strong>The Destruction of the Political Center:</strong> Historical macro datasets prove that post-debt crises, populist and radical parties surge by over 30%.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-400 mt-0.5">04.</span>
                  <span><strong>Externalizing Domestic Fracture:</strong> Systemic economic depressions throughout history routinely transition into geopolitical and trade confrontation.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <div className="space-y-12">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-red-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-red-500/50 inline-block"></span>
                The Front-Running of Central Banks
              </h3>
              <p className="leading-relaxed">
                Central banks derive their power from market psychology: the belief that they possess tools to control economic outcomes. But that credibility has been spent. 
              </p>
              <p className="leading-relaxed mt-4">
                In the 1990s, an unexpected interest rate cut stimulated borrowing and business investment. Today, market participants understand that every rate cut is a desperate attempt to monetize unpayable sovereign deficits. Rather than investing in long-term factories, capital immediately front-runs the central bank by buying gold, physical commodities, and scarce assets. The stimulus no longer reaches the real economy; it produces immediate stagflation.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-red-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-red-500/50 inline-block"></span>
                The Inevitable Decade of Depression
              </h3>
              <p className="leading-relaxed">
                The global economy is entering a secular clearing phase that traditional economists mistakenly categorize as a temporary recession. In reality, it is a multi-year balance sheet contraction.
              </p>
              <p className="leading-relaxed mt-4">
                When consumers and corporations are tapped out of leverage, lowering interest rates fails to spark new borrowing—an impasse John Maynard Keynes described as "pushing on a string." The debt engine stalls. Growth turns anaemic, tax receipts plunge, and governments must choose between explicit sovereign default or hyper-inflationary currency debasement.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-red-950/20 border border-red-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]"></div>
              <h3 className="text-2xl font-semibold mb-4 text-white flex items-center gap-3">
                <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                The Societal Fracture & Externalization of Rage
              </h3>
              <p className="leading-relaxed text-gray-300">
                Economic decay is never solely financial; it directly determines the health of the body politic. As chronic stagflation erodes living standards and the generational wealth divide widens (Module 05), the moderate political center collapses. 
              </p>
              <p className="leading-relaxed mt-4 text-gray-300">
                Citizens instinctively recognize that traditional political parties are captured by the debt status quo. Desperate for relief, the populace gravitates toward radical political outsiders who promise to smash the machine.
              </p>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-red-500/50 bg-black/20 text-red-100/90 italic">
                Throughout history, ruling classes threatened by internal domestic collapse have turned to the oldest diversionary playbook: externalizing the blame onto foreign adversaries. Trade wars, tariff escalations, and currency embargoes inevitably metastasize into kinetic conflict.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
