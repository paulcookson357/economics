import NotebookAudioPlayer from '../components/NotebookAudioPlayer';
import MacroChart from '../components/MacroChart';
import { 
  marginalDebtData, 
  marginalDebtSeries, 
  marginalDebtStats 
} from '../data/macroDatasets';

export const metadata = {
  title: 'Module 02: The Debt Cycle Necessity | The Living Model',
  description: 'Why post-1971 fiat economies are structurally trapped into geometric debt expansion to survive.',
};

export default function Module02() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-6 sm:px-8 py-16 md:py-20">
      <header className="mb-12 border-b border-white/10 pb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium tracking-wide mb-6">
          Module 02
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Debt Cycle Necessity.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
          Why post-1971 fiat economies face the law of diminishing returns on credit, requiring geometric debt expansion to prevent structural depression.
        </p>
      </header>

      {/* Core Premise & Full-Width Empirical Macro Chart */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4 text-white font-outfit">Core Premise</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          The post-1971 fiat economy is fundamentally a confidence game constructed on the necessity of continuous credit acceleration. Because modern unbacked currency enters circulation almost exclusively as interest-bearing debt, the principal plus interest required to service that debt strictly exceeds the total money in existence. The system is therefore mathematically insolvent at inception unless <em>new debt</em> is created at a faster rate than the compound interest accruing on existing obligations.
        </p>

        {/* Empirical Macro Chart - Full Width */}
        <MacroChart
          title="The Law of Diminishing Marginal Productivity of Debt (1965–2024)"
          subtitle="Bureau of Economic Analysis & Federal Reserve Flow of Funds data reveals the collapse in economic efficiency: the dollars of real GDP generated per $1.00 of new total debt issued has fallen by over 81%, while total debt as a percentage of GDP soared to 366%."
          type="line"
          data={marginalDebtData}
          series={marginalDebtSeries}
          source="Federal Reserve Flow of Funds (Z.1) & US Bureau of Economic Analysis (BEA)"
          sourceUrl="https://www.federalreserve.gov/releases/z1/"
          statCallouts={marginalDebtStats}
          annotationLine={{
            label: '2008',
            text: '2008: Debt Saturation Point',
            color: '#c084fc'
          }}
          themeColor="purple"
        />
      </section>

      {/* Deep Dive & Audio Player Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative pt-12 border-t border-white/10">
        <div className="lg:col-span-12 xl:col-span-5 relative order-2 xl:order-1">
          <div className="sticky top-10">
            <NotebookAudioPlayer 
              title="Audio Overview: Module 02"
              audioSrc="" 
            />
            
            <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Key Takeaways</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-0.5">01.</span>
                  <span><strong>The Diminishing Return on Debt:</strong> Generating $1.00 of GDP required only $1.16 of debt in 1965. Today, it demands over $6.25 in new borrowing.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-0.5">02.</span>
                  <span><strong>The Binary Course:</strong> The system cannot pause. It must choose hyper-leverage through continuous credit creation, or an immediate systemic debt deflation.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-0.5">03.</span>
                  <span><strong>Institutional Attrition:</strong> The breaking point will not arrive through intellectual debate, but when balance sheets can no longer absorb the sheer volume of issuance.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <div className="space-y-12">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-purple-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-purple-500/50 inline-block"></span>
                The Physics of Marginal Debt Decay
              </h3>
              <p className="leading-relaxed">
                In the early decades of credit expansion, new loans funded productive enterprise: interstate highways, microchip fabrication plants, power grids, and factory automation. That capital created tangible output that easily outpaced the debt service.
              </p>
              <p className="leading-relaxed mt-4">
                Today, as total credit market debt reaches $98 Trillion, the vast majority of new borrowing is strictly defensive. It is borrowed to pay the interest on previous loans, cover unfunded entitlements, or engage in corporate financial engineering (such as debt-funded share buybacks). When capital produces no new physical productivity, debt becomes dead weight. Each additional percentage point of GDP demands an ever-larger mountain of borrowed liquidity.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-purple-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-purple-500/50 inline-block"></span>
                The Political Horizon Trap
              </h3>
              <p className="leading-relaxed">
                Democratic politicians operate inside 2- to 4-year election horizons. Any policy that attempts to address systemic leverage—such as cutting entitlement deficits or raising interest rates to clean out bad debt—imposes instantaneous, highly concentrated short-term pain. The benefits of that fiscal discipline, by contrast, take decades to materialize.
              </p>
              <p className="leading-relaxed mt-4">
                Consequently, no sitting political party can voluntarily choose discipline without committing electoral suicide. The democratic structure acts as an evolutionary filter: politicians who tell the truth about the debt math are systematically replaced by candidates who promise further debt-financed stimulus.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-purple-950/20 border border-purple-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
              <h3 className="text-2xl font-semibold mb-4 text-white flex items-center gap-3">
                <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                The Central Bank Survival Imperative
              </h3>
              <p className="leading-relaxed text-gray-300">
                While politicians are governed by elections, central bankers are governed by the fear of systemic implosion. Central banks understand the toxic reality of zombie debt. But because the entire commercial banking framework holds sovereign debt and commercial paper as core Tier 1 capital, allowing rates to normalize to historical averages (5% to 7%) destroys the nominal asset value of that collateral.
              </p>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-purple-500/50 bg-black/20 text-purple-100/90 italic">
                Central bankers are forced to cut interest rates and print emergency liquidity not because they are ignorant of the long-term danger, but because refusing to do so causes the immediate, violent collapse of the global financial architecture on their watch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
