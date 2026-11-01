import NotebookAudioPlayer from '../components/NotebookAudioPlayer';
import MacroChart from '../components/MacroChart';
import { 
  generationalWealthData, 
  generationalWealthSeries, 
  generationalWealthStats,
  fertilityHousingData,
  fertilityHousingSeries
} from '../data/macroDatasets';

export const metadata = {
  title: 'Module 05: The Generational Betrayal | The Living Model',
  description: 'How the macroeconomic policies of asset inflation create an unbridgeable wealth chasm between the asset-owning generation and their children.',
};

export default function Module05() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-6 sm:px-8 py-16 md:py-20">
      <header className="mb-12 border-b border-white/10 pb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium tracking-wide mb-6">
          Module 05
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Generational Betrayal.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
          How forty years of interest rate suppression engineered an Accidental Aristocracy, replaced meritocracy with inheritance, and triggered a demographic crisis.
        </p>
      </header>

      {/* Core Premise & Primary Macro Chart */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4 text-white font-outfit">Core Premise</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          The macroeconomic policy of relentless asset inflation does not merely distort financial markets; it fundamentally tears up the intergenerational social contract. By utilizing residential housing as the warehouse for national debt (Module 03), the political and monetary apparatus rewarded older asset owners with four decades of unearned capital gains, while simultaneously stripping their children of the ability to build wealth through productive labor.
        </p>

        {/* Primary Empirical Macro Chart - Full Width */}
        <MacroChart
          title="Generational Wealth at Age 35: Boomers vs Gen X vs Millennials"
          subtitle="Federal Reserve Distributional Financial Accounts (DFA) data comparing the share of total US household wealth owned by each generational cohort when they reached the median age of 35. Millennials own less than a quarter of what Boomers commanded at the same life milestone."
          type="bar"
          data={generationalWealthData}
          series={generationalWealthSeries}
          source="Federal Reserve Distributional Financial Accounts (DFA) & Survey of Consumer Finances (SCF)"
          sourceUrl="https://www.federalreserve.gov/releases/efa/efa-distributional-financial-accounts.htm"
          statCallouts={generationalWealthStats}
          themeColor="amber"
        />
      </section>

      {/* Deep Dive & Audio Player Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative pt-12 border-t border-white/10">
        <div className="lg:col-span-12 xl:col-span-5 relative order-2 xl:order-1">
          <div className="sticky top-10">
            <NotebookAudioPlayer 
              title="Audio Overview: Module 05"
              audioSrc="" 
            />
            
            <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Key Takeaways</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <span className="text-amber-400 mt-0.5">01.</span>
                  <span><strong>The 4x Wealth Deficit:</strong> At median age 35, Baby Boomers held 21.3% of national wealth; Millennials at the same age held just 5.1%.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-400 mt-0.5">02.</span>
                  <span><strong>The Accidental Aristocracy:</strong> Boomer wealth was generated not by superior labor productivity, but by the mathematical tailwind of a 40-year rate collapse.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-400 mt-0.5">03.</span>
                  <span><strong>The Demise of Meritocracy:</strong> Diligent labor can no longer overcome an 8x price-to-income multiple; wealth has become dynastic.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-400 mt-0.5">04.</span>
                  <span><strong>Demographic Collapse:</strong> When an entire generation is priced out of independent shelter, family formation is deferred and birth rates crater.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <div className="space-y-12">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-amber-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-amber-500/50 inline-block"></span>
                The Accidental Aristocracy
              </h3>
              <p className="leading-relaxed">
                The immense wealth accumulated by the older demographic of homeowners was not primarily the result of unprecedented personal thrift or technological ingenuity. It was the mathematical gift of acquiring real assets at the start of a 40-year secular bond bull market.
              </p>
              <p className="leading-relaxed mt-4">
                In 1981, US 10-year Treasury yields stood at 15.8% and UK base rates at 16%. Over the subsequent four decades, central banks systematically drove interest rates to zero. Because mortgage borrowing capacity expands exponentially as interest rates drop, identical suburban homes saw their paper valuations surge 10x to 20x. This created an "Accidental Aristocracy"—a generation whose net worth was largely manufactured by central bank balance sheet expansion.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-amber-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-amber-500/50 inline-block"></span>
                The Middle-Class Conflict of Interest
              </h3>
              <p className="leading-relaxed">
                The political pressure to preserve this inflated asset structure does not come solely from Wall Street hedge funds. It comes with ferocious electoral solidarity from middle-class suburban homeowners.
              </p>
              <p className="leading-relaxed mt-4">
                Because pensions were shifted from defined-benefit corporate guarantees to market-dependent schemes, the average middle-class voter views their home as their primary healthcare buffer, nursing home fund, and legacy nest egg. As a result, they will reliably vote against any policy—whether mass construction, zoning liberalization, or interest rate normalization—that threatens to lower home values, even though doing so locks their own children out of the economy.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-amber-950/20 border border-amber-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]"></div>
              <h3 className="text-2xl font-semibold mb-4 text-white flex items-center gap-3">
                <svg className="w-6 h-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                The Feudalization of Society: Inheritors vs. Excluded
              </h3>
              <p className="leading-relaxed text-gray-300">
                When the price-to-income multiple exceeds 6x to 8x, the founding myth of meritocratic capitalism dissolves. A young professional earning a top-decile salary cannot save fast enough through after-tax labor to match the compound appreciation of existing property.
              </p>
              <p className="leading-relaxed mt-4 text-gray-300">
                Society bifurcates into two distinct castes: <strong>The Inheritors</strong>, who receive family equity transfers to purchase assets, and <strong>The Excluded</strong>, who are permanently consigned to renting and servicing the landlord class. Merit, work ethic, and intellect become secondary to the balance sheet of one's grandparents.
              </p>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-amber-500/50 bg-black/20 text-amber-100/90 italic">
                The popular narrative of the "Bank of Mom and Dad" is not a benign family gift; it is the final mechanism whereby parental equity is extracted to force the child into signing a maximum-leverage 35-year mortgage.
              </p>
            </div>

            {/* Secondary Macro Chart: Demographic Toll */}
            <div className="not-prose my-10">
              <MacroChart
                title="The Demographic Toll: Total Fertility Rate vs Housing Price Multiple"
                subtitle="As the home price-to-income multiple doubled from 2.4x to 5.7x, the total fertility rate in the US and UK plunged from 2.48 to 1.55—well below the 2.1 replacement rate. Young adults cannot form families in bedrooms they cannot afford to leave."
                type="line"
                data={fertilityHousingData}
                series={fertilityHousingSeries}
                source="CDC National Vital Statistics Reports, UK ONS & US Census Bureau"
                statCallouts={[
                  { label: '1970 Fertility Rate', value: '2.48', change: 'Sustainable Population', trend: 'up' },
                  { label: '2024 Fertility Rate', value: '1.55', change: 'Demographic Trap', trend: 'down' },
                  { label: 'Median First-Time Buyer Age', value: '36 Yrs', change: 'Up from 28 Yrs in 1980', trend: 'down' },
                  { label: 'Adults Living With Parents', value: '32%', change: 'Highest since 1940', trend: 'up' },
                ]}
                themeColor="amber"
              />
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-amber-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-amber-500/50 inline-block"></span>
                The Biological Endpoint: Demographic Suicide
              </h3>
              <p className="leading-relaxed">
                The ultimate cost of financializing shelter is demographic collapse. Human beings are biological organisms; when their territory is restricted and securing a nest requires decades of indentured financial servitude, reproduction is delayed and ultimately abandoned.
              </p>
              <p className="leading-relaxed mt-4">
                The fiat debt engine, designed to artificially juice GDP for current voters, has poisoned the very biological pipeline needed to sustain civilization. A nation that sacrifices its young to protect the paper valuations of its elderly has surrendered its future.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
