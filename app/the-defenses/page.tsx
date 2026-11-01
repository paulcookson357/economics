import NotebookAudioPlayer from '../components/NotebookAudioPlayer';
import MacroChart from '../components/MacroChart';
import { 
  patientCapitalData, 
  patientCapitalSeries, 
  patientCapitalStats 
} from '../data/macroDatasets';

export const metadata = {
  title: 'Module 06: The Defenses | The Living Model',
  description: 'Addressing the primary Keynesian and Technological criticisms of the macroeconomic framework.',
};

export default function Module06() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-6 sm:px-8 py-16 md:py-20">
      <header className="mb-12 border-b border-white/10 pb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium tracking-wide mb-6">
          Module 06
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Defenses.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
          Addressing the two primary orthodox criticisms: the Keynesian terror of deflationary spirals, and the techno-optimist delusion that AI will neutralize fiat debt.
        </p>
      </header>

      {/* Core Defense & Full-Width Empirical Macro Chart */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4 text-white font-outfit">The Empirical Refutation of the Bottomless Void</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          Mainstream central bankers argue that allowing a true recessionary clearing event would trigger an unstoppable deflationary collapse because demand would vanish into an empty abyss. This ignores empirical market realities: disciplined capital does not vanish; it retreats to the sidelines and accumulates cash, waiting for artificial state props to end so it can acquire real assets at sustainable clearing valuations.
        </p>

        {/* Empirical Macro Chart - Full Width */}
        <MacroChart
          title="Patient Capital Waiting on the Sidelines: Berkshire Cash & Global PE Dry Powder"
          subtitle="Far from an empty abyss, massive pools of disciplined capital are deliberately hoarding cash, waiting for artificial state props to end so they can buy real assets at productive clearing prices."
          type="line"
          data={patientCapitalData}
          series={patientCapitalSeries}
          source="Berkshire Hathaway SEC 10-K Filings & Bain & Company Global Private Equity Report (2024)"
          statCallouts={patientCapitalStats}
          themeColor="blue"
        />
      </section>

      {/* Deep Dive & Audio Player Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative pt-12 border-t border-white/10">
        <div className="lg:col-span-12 xl:col-span-5 relative order-2 xl:order-1">
          <div className="sticky top-10">
            <NotebookAudioPlayer 
              title="Audio Overview: Module 06"
              audioSrc="" 
            />
            
            <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Key Defenses</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <span className="text-blue-400 mt-0.5">01.</span>
                  <span><strong>The Organic Market Floor:</strong> Over $4.5 Trillion in patient capital (Berkshire Hathaway, private equity dry powder) sits on the sidelines waiting for realistic valuations.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 mt-0.5">02.</span>
                  <span><strong>The Broken Leg Axiom:</strong> Extending and pretending does not heal the body; it merely converts a treatable fracture into systemic gangrene.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 mt-0.5">03.</span>
                  <span><strong>The Limits of Tech Deflation:</strong> AI and software make bits cheap, but human survival requires atoms (housing, energy, healthcare) where fiat inflation reigns supreme.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <div className="space-y-12">
            
            {/* Criticism 1 Block */}
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-white">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 text-sm font-bold border border-blue-500/30">1</span>
                Criticism 1: The Keynesian Deflationary Panic
              </h2>
              <p className="leading-relaxed mb-6 p-4 bg-black/20 border-l-2 border-blue-500/50 rounded-r-lg text-gray-300">
                <strong className="text-white">The Orthodox Critique:</strong> Mainstream economists insist that deliberately allowing a recessionary "clearing event" (letting zombie companies and bad debt fail) would trigger an uncontrollable deflationary death spiral, destroying the global banking system. Therefore, infinite liquidity interventions are mandatory.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium text-blue-300 mb-2">The Fallacy of the Bottomless Void</h3>
                  <p className="leading-relaxed">
                    The Keynesian argument presumes that in the absence of central bank money printing, market demand drops to absolute zero. This ignores the most basic law of economic physics: <strong>every real asset has an organic clearing price</strong>.
                  </p>
                  <p className="leading-relaxed mt-4">
                    When asset prices are artificially inflated by subsidized debt, prudent capital retreats to the sidelines and waits. The presence of record-shattering cash reserves demonstrates that capital has not disappeared; it is simply boycotting manipulated valuations.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-blue-300 mb-2">The Analogy of the Broken Leg</h3>
                  <p className="leading-relaxed">
                    Attempting to prevent all economic contractions through credit stimulus is identical to a runner who breaks a leg, refuses a cast because it impairs mobility, and repeatedly injects fentanyl into the bone so they can keep sprinting.
                  </p>
                  <p className="leading-relaxed mt-4">
                    In the short run, the runner maintains their lap times. In the long run, the bone shatters through the skin and sepsis sets in. A recession is not a disease; it is the cast that allows the bone to knit back together in alignment. By running for 40 years on broken limbs, the fiat system has guaranteed that when the cast is finally applied, the agony will be profound.
                  </p>
                </div>
              </div>
            </div>

            {/* Criticism 2 Block */}
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-white">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 text-sm font-bold border border-blue-500/30">2</span>
                Criticism 2: The Technological Deflation Mirage
              </h2>
              <p className="leading-relaxed mb-6 p-4 bg-black/20 border-l-2 border-blue-500/50 rounded-r-lg text-gray-300">
                <strong className="text-white">The Techno-Optimist Critique:</strong> Silicon Valley proponents assert that Artificial Intelligence, robotics, and automation will drive the marginal cost of production to near-zero. They believe this technological deflation will naturally offset debt expansion, making systemic leverage irrelevant.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium text-blue-300 mb-2">The Atoms vs. Bits Divide</h3>
                  <p className="leading-relaxed">
                    Technology is genuinely deflationary in the realm of <em>bits</em>—computation, software streaming, digital media, and consumer electronics have collapsed in real cost. However, the non-discretionary necessities of biological human existence reside in the realm of <em>atoms</em>.
                  </p>
                  <p className="leading-relaxed mt-4">
                    AI cannot synthesize new physical land in desirable metropolitan zones. Robotics cannot reduce the sovereign debt burden or eliminate the need for concrete, copper, electricity, and clean water. While digital software drops in price, the cost of housing, higher education, healthcare, and primary insurance has risen at triple the rate of headline CPI.
                  </p>
                </div>

                <div className="p-6 rounded-xl bg-blue-950/20 border border-blue-500/30">
                  <h3 className="text-xl font-medium text-white mb-2">The Scale Mismatch</h3>
                  <p className="leading-relaxed text-gray-300">
                    Global debt now stands at over <strong>$315 Trillion</strong>. The compound interest service on that mountain of credit expands at roughly $12 to $15 Trillion every twelve months. No amount of AI software efficiency can produce enough real physical tax revenue to mathematically outrun an exponential compound interest curve. Technology cannot cure a monetary disease.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
