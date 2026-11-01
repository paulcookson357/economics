import NotebookAudioPlayer from '../components/NotebookAudioPlayer';
import MacroChart from '../components/MacroChart';
import { 
  zombieFirmsData, 
  zombieFirmsSeries, 
  zombieFirmsStats 
} from '../data/macroDatasets';

export const metadata = {
  title: 'Module 01: The Productivity Mirage | The Living Model',
  description: 'An exploration of how artificially low interest rates functionally suppress genuine economic fitness and innovation.',
};

export default function Module01() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-6 sm:px-8 py-16 md:py-20">
      <header className="mb-12 border-b border-white/10 pb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium tracking-wide mb-6">
          Module 01
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Productivity Mirage.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
          How artificially suppressed interest rates functionally eliminate the biological necessity of economic clearing, trapping capital inside unproductive zombie corporations.
        </p>
      </header>

      {/* Core Premise & Full-Width Empirical Macro Chart */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4 text-white font-outfit">Core Premise</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          Productivity growth is functionally suppressed by artificially low interest rates. In an unmanipulated market, interest rates serve as the <strong>hurdle rate of civilization</strong>—the minimum return an enterprise must generate on capital to justify using society's scarce resources. When central banks force the cost of borrowing toward zero, that critical filter vanishes. Cheap money acts as an artificial synthetic steroid that substitutes for authentic economic fitness.
        </p>

        {/* Empirical Macro Chart - Full Width */}
        <MacroChart
          title="The Zombie Economy: Proliferation of Unviable Firms vs Central Bank Policy Rate"
          subtitle="Empirical data from the Bank for International Settlements (BIS) tracks the percentage of listed non-financial firms unable to cover debt service from operating profits (EBIT) for 3 consecutive years. As policy rates were driven to zero, zombie firm prevalence expanded sevenfold."
          type="line"
          data={zombieFirmsData}
          series={zombieFirmsSeries}
          source="Bank for International Settlements (BIS) Working Paper No. 882 (Banerjee & Hofmann) & FRED"
          sourceUrl="https://www.bis.org/publ/work882.htm"
          statCallouts={zombieFirmsStats}
          annotationLine={{
            label: '2009',
            text: '2009: Global ZIRP Imposed',
            color: '#818cf8'
          }}
          themeColor="indigo"
        />
      </section>

      {/* Deep Dive & Audio Player Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative pt-12 border-t border-white/10">
        <div className="lg:col-span-12 xl:col-span-5 relative order-2 xl:order-1">
          <div className="sticky top-10">
            <NotebookAudioPlayer 
              title="Audio Overview: Module 01"
              audioSrc="/audio/Why_the_economy_feels_mathematically_impossible.m4a" 
            />
            
            <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Key Takeaways</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <span className="text-indigo-400 mt-0.5">01.</span>
                  <span><strong>Cheap Money Eliminates Optimization:</strong> When capital carries a near-zero hurdle rate, firms substitute cheap debt for authentic structural innovation.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-400 mt-0.5">02.</span>
                  <span><strong>The Evergreening Trap:</strong> Central banks suppress interest rates to prevent legacy balance sheets from blowing up, inadvertently creating a 7x surge in corporate zombies.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-400 mt-0.5">03.</span>
                  <span><strong>Subverted Risk Logic:</strong> In a free market, distressed borrowers face severe penalty rates. Central banks inverted this axiom by providing near-free emergency credit.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-medium text-indigo-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-indigo-500/50 inline-block"></span>
                The Analogy of the Loosened Belt
              </h3>
              <p className="leading-relaxed">
                Imagine an individual gaining unhealthy weight. The disciplined response is structural dietary reform, metabolic conditioning, and exercise. The fiat response is simply unbuckling and loosening the belt another notch. 
              </p>
              <p className="leading-relaxed mt-4">
                Instead of undergoing the difficult, painful process of operational restructuring, automated efficiency, or competitive rationalization, corporations are handed cheap debt lines to paper over operational deficits. This produces the statistical illusion of growth—headcount remains stable and gross revenue ticks up—while masking the steady decay of underlying unit economics.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-medium text-indigo-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-indigo-500/50 inline-block"></span>
                The Forest Fire Analogy & Creative Destruction
              </h3>
              <p className="leading-relaxed">
                Recessions serve an essential biological function in economic ecosystems, identical to winter frosts or seasonal forest fires. When a controlled fire burns through a forest, it clears out diseased wood, dead underbrush, and sterile debris, returning vital nutrients to the soil and allowing sunlight to reach young, dynamic saplings.
              </p>
              <p className="leading-relaxed mt-4">
                By intervening at every sign of cyclical downturn with emergency liquidity, central banks suppress every minor blaze. Over forty years, the unburnt deadwood has piled up to catastrophic levels. Zombie corporations—firms whose operating earnings cannot even service the interest on their debts—now represent approximately one in five publicly traded enterprises in the developed world. These living corpses lock up skilled engineers, commercial real estate, and capital lines that should be reallocated to genuine innovators.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
              <h3 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                The Inversion of the Lender of Last Resort
              </h3>
              <p className="leading-relaxed text-gray-300">
                The classical doctrine of the lender of last resort (formulated by Walter Bagehot in 1873) established a strict invariant: <em>lend freely to solvent banks, against good collateral, at a steep penalty rate</em>. The penalty rate guarantees that borrowing from the central bank remains a punitive last resort.
              </p>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-indigo-500/50 bg-black/30 text-indigo-100/90 italic">
                Modern central banking inverted Bagehot entirely. When distressed entities approach insolvency, central banks drop interest rates to zero and purchase impaired collateral at face value. By socializing the loss and removing the penalty, they subsidize insolvency across the whole economy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
