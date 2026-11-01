import NotebookAudioPlayer from '../components/NotebookAudioPlayer';
import MacroChart from '../components/MacroChart';
import { 
  institutionalTrustData, 
  institutionalTrustSeries, 
  institutionalTrustStats 
} from '../data/macroDatasets';

export const metadata = {
  title: 'Module 08: The Decentralized Escape | The Living Model',
  description: 'Bypassing the political class via direct blockchain referenda: defending the electorate\'s intelligence against the systemic threat of algorithmic capture.',
};

export default function Module08() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-6 sm:px-8 py-16 md:py-20">
      <header className="mb-12 border-b border-white/10 pb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium tracking-wide mb-6">
          Module 08
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Decentralized Escape.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
          If the political class is structurally incapable of orchestrating an orderly monetary transition, the sole non-violent escape route is direct, cryptographic consensus.
        </p>
      </header>

      {/* Core Premise & Full-Width Empirical Macro Chart */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4 text-white font-outfit">Core Premise</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          The fundamental lesson of public choice economics is that institutions serve the interests of those who manage them. Representative politicians will never vote to restore hard money, cap national borrowing, or allow overvalued assets to clear, because their power, salaries, and campaign war chests are derived entirely from allocating fiat credit. Therefore, appealing to the political class to reform the system is an exercise in futility. The solution must be architectural: <strong>bypassing the intermediary through direct, cryptographic consensus</strong>.
        </p>

        {/* Empirical Macro Chart - Full Width */}
        <MacroChart
          title="The Institutional Collapse: Trust in Government vs Electorate Alienation"
          subtitle="Pew Research Center and Gallup surveys chronicle the six-decade erosion of public confidence in centralized political leadership. Trust has plunged from 77% in 1964 to 16% in 2024, while voters refusing major party affiliation have climbed to a record 49%."
          type="line"
          data={institutionalTrustData}
          series={institutionalTrustSeries}
          source="Pew Research Center & Gallup Historical Governance Surveys (2024)"
          sourceUrl="https://www.pewresearch.org/politics/2024/06/24/public-trust-in-government-1958-2024/"
          statCallouts={institutionalTrustStats}
          annotationLine={{
            label: '2008',
            text: '2008: GFC Trust Fracture',
            color: '#14b8a6'
          }}
          themeColor="teal"
        />
      </section>

      {/* Deep Dive & Audio Player Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative pt-12 border-t border-white/10">
        <div className="lg:col-span-12 xl:col-span-5 relative order-2 xl:order-1">
          <div className="sticky top-10">
            <NotebookAudioPlayer 
              title="Audio Overview: Module 08"
              audioSrc="" 
            />
            
            <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Core Principles</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <span className="text-teal-400 mt-0.5">01.</span>
                  <span><strong>The Sunk Incentive:</strong> You cannot ask the managerial political machine to dismantle the very debt engine that justifies its existence.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-teal-400 mt-0.5">02.</span>
                  <span><strong>Institutional Trust Collapse:</strong> Public faith in federal governance has fallen from 77% to 16%, creating a historic vacuum for direct consensus.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-teal-400 mt-0.5">03.</span>
                  <span><strong>The Algorithmic Threat:</strong> As representative politicians are bypassed, algorithmic capture and AI-driven echo chambers become the primary attack vector.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-teal-400 mt-0.5">04.</span>
                  <span><strong>The Democratic Trojan Horse:</strong> Electing single-purpose representatives whose sole mandate is to ratify cryptographic referenda and dissolve the chamber.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <div className="space-y-12">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-teal-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-teal-500/50 inline-block"></span>
                The Machine Cannot Dismantle Itself
              </h3>
              <p className="leading-relaxed">
                Expecting Congress or Parliament to curtail money printing is like expecting a casino to ban roulette. The entire apparatus of modern government—from corporate subsidies and defense spending to unfunded welfare programs—is lubricated by the ability to borrow without bound.
              </p>
              <p className="leading-relaxed mt-4">
                When monetary discipline was historically enforced by gold, governments could not spend what they could not tax. Restoring that discipline through political consensus is impossible. The only viable path forward is removing monetary authority from political discretion entirely through immutable, code-enforced mathematical rules.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-teal-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-teal-500/50 inline-block"></span>
                The Primary Threat: Algorithmic Capture
              </h3>
              <p className="leading-relaxed">
                When representative politicians are removed from decision-making, power does not automatically default to rational citizens. It transfers instantly to the <strong>information rails</strong> that shape public perception.
              </p>
              <p className="leading-relaxed mt-4">
                Today, over 80% of digital news traffic is mediated by three proprietary recommendation algorithms engineered to maximize emotional outrage and platform retention. In a direct voting framework, the greatest danger is not that voters are unintelligent; it is that their cognitive inputs are systematically manipulated by proprietary algorithms. A viable decentralized governance framework must be paired with open-source, cryptographically verified information protocols.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-teal-950/20 border border-teal-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-teal-500 shadow-[0_0_15px_rgba(20,184,166,0.5)]"></div>
              <h3 className="text-2xl font-semibold mb-4 text-white flex items-center gap-3">
                <svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                The Democratic Trojan Horse Strategy
              </h3>
              <p className="leading-relaxed text-gray-300">
                How does a decentralized escape occur within the existing legal framework? Not through violent revolution, which historically leads to authoritarian tyranny, but through a legitimate constitutional <strong>Trojan Horse</strong>:
              </p>
              <div className="space-y-4 my-6">
                <div className="p-4 rounded-xl bg-black/30 border border-teal-500/20 text-sm">
                  <strong className="text-white block mb-1">Step 1: The Single-Issue Coalition</strong>
                  Citizens organize across traditional left-right divides to elect slate candidates who run on a single platform promise: never proposing or voting on conventional legislation.
                </div>
                <div className="p-4 rounded-xl bg-black/30 border border-teal-500/20 text-sm">
                  <strong className="text-white block mb-1">Step 2: Ratification of Direct Cryptographic Referenda</strong>
                  Upon taking their seats, these candidates pass one binding constitutional bill: mandating that all monetary policy, debt authorizations, and baseline spending rules must be approved via direct, zero-knowledge verified blockchain referenda by all registered citizens.
                </div>
                <div className="p-4 rounded-xl bg-black/30 border border-teal-500/20 text-sm">
                  <strong className="text-white block mb-1">Step 3: Dissolution of the Rent-Seeking Chamber</strong>
                  With policy decisions returned directly to the citizenry and anchored to hard cryptographic rules, the professional political class is rendered obsolete.
                </div>
              </div>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-teal-500/50 bg-black/20 text-teal-100/90 italic">
                Decentralization is not an ideological utopian fantasy; it is the sole non-violent architectural escape valve when the mathematics of fiat money reaches its final exhaustion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
