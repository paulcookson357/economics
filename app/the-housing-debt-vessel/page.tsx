import NotebookAudioPlayer from '../components/NotebookAudioPlayer';
import MacroChart from '../components/MacroChart';
import { 
  housingAffordabilityData, 
  housingAffordabilitySeries, 
  housingAffordabilityStats 
} from '../data/macroDatasets';

export const metadata = {
  title: 'Module 03: The Housing Debt Vessel | The Living Model',
  description: 'How governments utilize housing not as shelter, but as the primary financial utility to warehouse systemic macroeconomic debt.',
};

export default function Module03() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-6 sm:px-8 py-16 md:py-20">
      <header className="mb-12 border-b border-white/10 pb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium tracking-wide mb-6">
          Module 03
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Housing Debt Vessel.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
          How governments transformed residential shelter from a biological necessity into the primary macroeconomic utility used to warehouse systemic fiat debt.
        </p>
      </header>

      {/* Core Premise & Full-Width Empirical Macro Chart */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4 text-white font-outfit">Core Premise</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          If the fiat system structurally requires geometric debt expansion to survive (Module 02), that debt cannot sit exclusively on the balance sheet of the central government without triggering an immediate currency run. The debt burden must be systematically distributed into private households. To achieve this, the political apparatus systematically financialized residential shelter—transforming housing from a biological necessity into the apex vessel engineered to warehouse macroeconomic debt.
        </p>

        {/* Empirical Macro Chart - Full Width */}
        <MacroChart
          title="The Housing Affordability Fracture: Home Price-to-Income Multiples (1970–2024)"
          subtitle="Data from the US Census, Harvard Joint Center for Housing Studies, and the UK Office for National Statistics reveals the structural decoupling of home values from median wages. In 1970, a typical home cost 2.4x annual income in the US; today it exceeds 5.7x nationally and 8.4x in the UK."
          type="line"
          data={housingAffordabilityData}
          series={housingAffordabilitySeries}
          source="US Census Bureau, HUD, Harvard JCHS & UK Office for National Statistics (ONS)"
          sourceUrl="https://www.jchs.harvard.edu/state-nations-housing-2024"
          statCallouts={housingAffordabilityStats}
          annotationLine={{
            label: '2022',
            text: '2022: Multi-Decade Unaffordability Peak',
            color: '#10b981'
          }}
          themeColor="emerald"
        />
      </section>

      {/* Deep Dive & Audio Player Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative pt-12 border-t border-white/10">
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
                  <span><strong>Housing as a Macroeconomic Utility:</strong> Shelter was financialized to absorb and distribute the massive tranches of credit required to keep the fiat engine alive.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-400 mt-0.5">02.</span>
                  <span><strong>The Affordability Illusion:</strong> State programs framed as "helping buyers" never lower asset prices; they solely manufacture new borrowers to support higher debt loads.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-400 mt-0.5">03.</span>
                  <span><strong>Rational NIMBYism:</strong> Restricting housing supply is not a market failure, but the rational self-defense of homeowners whose entire life savings are anchored to an inflated asset.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-400 mt-0.5">04.</span>
                  <span><strong>The Amortization Stretch:</strong> Stretching mortgages from 25 to 40 or 50 years is the final gambit to keep the debt vessel gorging without lowering home prices.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <div className="space-y-12">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-emerald-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-emerald-500/50 inline-block"></span>
                The Sector Rotation of Debt
              </h3>
              <p className="leading-relaxed">
                The state acts as an active conductor of debt distribution. Because no single economic sector can absorb unlimited leverage indefinitely, the state must orchestrate rotations. When corporate balance sheets become saturated, the state deregulates mortgages (such as the subprime expansion of the 1990s and 2000s). When households become tapped out, the government absorbs the debt onto the sovereign balance sheet via bank bailouts, until it can pivot to student loans, auto debt, or consumer credit.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-emerald-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-emerald-500/50 inline-block"></span>
                Why Housing is the Apex Vessel
              </h3>
              <p className="leading-relaxed">
                No other asset class matches housing as a warehouse for national debt. Because biological survival requires shelter, and cultural conditioning equates homeownership with adulthood, security, and civic virtue, citizens do not view a mortgage as dangerous leverage. They view it as their proudest accomplishment.
              </p>
              <p className="leading-relaxed mt-4">
                By providing government-backed mortgage guarantees (Fannie Mae, Freddie Mac, FHA) and structuring 30-year amortizations, the state successfully persuaded the middle class to willingly indenture 30% to 45% of their lifetime labor output directly into the banking sector.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
              <h3 className="text-2xl font-semibold mb-4 text-white flex items-center gap-3">
                <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                The Affordability Paradox & The Wealth Effect
              </h3>
              <p className="leading-relaxed text-gray-300">
                Whenever a politician pledges to "make housing affordable," notice the specific policy remedies they implement: first-time buyer grants, sub-market down payments, shared-equity schemes, or mortgage subsidies. 
              </p>
              <p className="leading-relaxed mt-4 text-gray-300">
                These policies do not reduce the cost of building houses; they merely subsidize the borrower’s ability to take on <em>larger mortgages</em>. Every subsidy is instantly capitalized into a higher selling price, enriching the existing asset holder while deeper trapping the buyer.
              </p>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-emerald-500/50 bg-black/20 text-emerald-100/90 italic">
                A system that relies on the "Wealth Effect"—using rising home equity to stimulate consumer confidence and credit card spending—cannot afford cheap housing. True housing affordability and GDP preservation are mathematically mutually exclusive.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-emerald-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-emerald-500/50 inline-block"></span>
                Zoning and NIMBYism: Rational Economic Self-Defense
              </h3>
              <p className="leading-relaxed">
                Pundits frequently decry zoning restrictions, planning delays, and NIMBY homeowner associations as irrational market distortions. In truth, they are the perfectly rational behavior of homeowners acting within the fiat debt vessel.
              </p>
              <p className="leading-relaxed mt-4">
                The state forced the middle class to gamble their entire life savings and retirement security on the future valuation of a single parcel of real estate. Having made that leveraged commitment, any local development that adds abundant supply and lowers prices directly threatens their solvency. Homeowners do not fight new construction out of malice; they fight it because a 15% drop in local property values could wipe out 100% of their net home equity.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-emerald-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-emerald-500/50 inline-block"></span>
                The Amortization Stretch: Erasing the Math
              </h3>
              <p className="leading-relaxed">
                When housing price-to-income multiples hit 6x to 8x and interest rates rise, the mathematical limits of a standard 25- or 30-year mortgage are reached. Rather than allowing prices to drop, governments and banks routinely stretch the loan duration.
              </p>
              <p className="leading-relaxed mt-4">
                We now see the normalization of 35-year, 40-year, and even 50-year intergenerational mortgages. Stretching the loan term lowers the monthly cash outflow just enough to qualify a buyer, while guaranteeing that virtually the entire payment for the first two decades goes directly to interest service. It is the final operational gambit to keep the debt vessel afloat without admitting that the asset price is broken.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
