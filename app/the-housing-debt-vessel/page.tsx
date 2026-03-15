import NotebookAudioPlayer from '../components/NotebookAudioPlayer';

export const metadata = {
  title: 'Module 03: The Housing Debt Vessel | The Living Model',
  description: 'How governments utilize housing not as shelter, but as the primary financial utility to warehouse systemic macroeconomic debt.',
};

export default function Module03() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-8 py-20">
      <header className="mb-16 border-b border-white/10 pb-12">
        <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium tracking-wide mb-6">
          Module 03
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Housing Debt Vessel.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
          How governments utilize housing not as shelter, but as the primary financial utility to warehouse systemic macroeconomic debt.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        <div className="lg:col-span-12 xl:col-span-5 relative order-2 xl:order-1">
          <div className="sticky top-10">
            <NotebookAudioPlayer 
              title="Audio Overview: Module 03"
              audioSrc="" 
            />
            
            <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Key Takeaways</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <span className="text-emerald-400 mt-0.5">01.</span>
                  <span>Housing is the apex vessel to distribute the structurally required debt.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-400 mt-0.5">02.</span>
                  <span>Affordability is a paradox: the goal is to manufacture new borrowers, not cheap assets.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-400 mt-0.5">03.</span>
                  <span>The Wealth Effect uses rising property values to encourage borrowing for consumption, accelerating the velocity of money.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <h2 className="text-2xl font-semibold mb-6">Core Premise</h2>
          <p className="mb-8 leading-relaxed">
            If the fiat system structurally requires geometric debt expansion to survive, that debt must be absorbed by someone. The government cannot borrow it all; the burden must be distributed. Therefore, the political class systematically identifies, targets, and deregulates specific "vessels" or sectors of the economy to gorge on new debt. Housing is not just a human necessity; in the modern era, it is primarily a financial utility used to warehouse the debt required to keep the broader macro-economy from collapsing.
          </p>

          <div className="space-y-12 mt-12">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-emerald-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-emerald-500/50 inline-block"></span>
                The Sector Rotation of Debt
              </h3>
              <p className="leading-relaxed">
                The government acts as a conductor of debt distribution. Because no single demographic or sector can absorb infinite leverage indefinitely, the government must rotate its focus. When one sector becomes saturated, the government pivots. Through targeted deregulation, tax incentives, or implicit guarantees, they encourage a new "tanker" of debt to fill the void.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-emerald-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-emerald-500/50 inline-block"></span>
                Housing as the Apex Vessel
              </h3>
              <p className="leading-relaxed">
                Of all potential debt vessels, housing is the most effectively exploited by the political apparatus. Because shelter is a biological necessity and homeownership is culturally tied to success and stability, it is the easiest sector to financialize. By lowering lending standards, backing mortgages, and incentivizing 30-year lock-ins, the government can reliably force massive tranches of new debt onto the middle class.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
              <h3 className="text-2xl font-semibold mb-4 text-white flex items-center gap-3">
                <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                The Paradox of Affordability and Wealth
              </h3>
              <p className="leading-relaxed text-gray-300">
                When politicians enact policies framed as "helping homebuyers," the true structural objective is almost never to make the physical asset cheaper. Governments actively *avoid* lowering nominal house prices because depreciating assets destroy economic confidence. 
                <br/><br/>
                The actual goal is to manufacture new borrowers who can take on massive new mortgages, and to stimulate the <strong>Velocity of Money</strong>. By ensuring house prices constantly rise, the government creates "property wealth," encouraging homeowners to consume more or explicitly borrow against their home equity.
              </p>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-emerald-500/50 bg-black/20 text-emerald-100/90 italic">
                Expanding GDP and genuinely affordable housing are mathematically mutually exclusive in a system that relies on housing as its primary debt engine.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-emerald-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-emerald-500/50 inline-block"></span>
                Supply Restrictions: Rational Resistance
              </h3>
              <p className="leading-relaxed">
                Supply restrictions (Zoning laws, NIMBYism) aren't market failures; they are the completely rational behavior of the homeowners within the debt vessel. The government has successfully forced the middle class to anchor their entire financial security to a highly-leveraged asset. Once anchored, it is mathematically irrational for those homeowners to vote for policies (like mass new supply) that would devalue their primary store of wealth.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-emerald-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-emerald-500/50 inline-block"></span>
                The Yield Limit: Erasing the Math
              </h3>
              <p className="leading-relaxed">
                What happens when average wages can no longer service the monthly payment required to buy the median home? Rather than allowing asset prices to fall (which would trigger a depression), the political class continually alters the rules of the debt itself. They stretch the amortization horizon (e.g., introducing 40 or 50-year mortgages) and structurally suppress interest rates (Module 01). Stretching the loan term is the final attempt to keep the debt mechanism gorging without instantly breaking the consumer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
