import NotebookAudioPlayer from '../components/NotebookAudioPlayer';

export const metadata = {
  title: 'Module 04: The GDP Deception | The Living Model',
  description: 'Why aggregate GDP is a mathematically deceptive scoreboard used by politicians to mask the structural decay of the working class.',
};

export default function Module04() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-8 py-20">
      <header className="mb-16 border-b border-white/10 pb-12">
        <div className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-medium tracking-wide mb-6">
          Module 04
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The GDP Deception.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
          Why aggregate GDP is a mathematically deceptive scoreboard used by politicians to mask the structural decay of the working class.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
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
                  <span>Aggregate GDP is a meaningless metric to the individual compared to relative distribution by decile.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-rose-400 mt-0.5">02.</span>
                  <span>Two Inflations: Government stimulus drives consumer inflation; Central Bank cuts drive asset inflation.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-rose-400 mt-0.5">03.</span>
                  <span>The poor will suffer protracted decline rather than rebel; the system only resets upon full macroeconomic volatility (hyperinflation/depression).</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <h2 className="text-2xl font-semibold mb-6">Core Premise</h2>
          <p className="mb-8 leading-relaxed">
            The primary metric used by politicians globally to claim economic success is the expansion of Gross Domestic Product (GDP). However, aggregate GDP growth is a fundamentally deceptive metric. It measures the total volume of economic activity but entirely obscures the *distribution* of that activity. A government can proudly declare that "the economy is growing" even if the majority of the population is becoming significantly poorer in real terms, provided the top deciles accumulate enough wealth to offset the difference.
          </p>

          <div className="space-y-12 mt-12">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-rose-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-rose-500/50 inline-block"></span>
                The True Metric: Distributional GDP
              </h3>
              <p className="leading-relaxed">
                To the individual citizen, aggregate national GDP is a meaningless statistic. If a nation’s GDP increases, but that entire increase is captured by the top 1%, the aggregate number is a lie to the other 99%. An honest economic scoreboard would not report a single aggregate number. It would report <strong>GDP per capita, segmented by income decile</strong>. Politicians refuse to use this metric because it would instantly expose the structural decay of the working class.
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
                To understand how GDP diverges from reality, one must understand how money enters the system to keep the debt cycle alive:
              </p>
              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-xl bg-black/20 border border-rose-500/20">
                  <strong className="text-white block mb-1">Government Stimulus (General Inflation):</strong>
                  When the government hands cash directly to the public, it is instantly spent on basic needs, driving up the price of goods and destroying purchasing power at the checkout counter.
                </div>
                <div className="p-4 rounded-xl bg-black/20 border border-rose-500/20">
                  <strong className="text-white block mb-1">Central Bank Rate Cuts (Asset Inflation):</strong>
                  When the Central Bank lowers rates, they lower the cost of borrowing for the wealthy and corporations. The wealthy use this cheap debt to buy assets (real estate, equities), creating staggering asset inflation.
                </div>
              </div>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-rose-500/50 bg-black/20 text-rose-100/90 italic">
                Asset inflation juices aggregate GDP and enriches the top deciles, while the resulting general inflation crushes the bottom deciles.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-rose-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-rose-500/50 inline-block"></span>
                The Protracted Decline
              </h3>
              <p className="leading-relaxed">
                A common assumption is that the working class will rapidly revolt against this mathematical divergence. The darker reality is that the lowest deciles lack the education and political power to change the structure. They will simply continue to suffer a declining standard of living. The divergence can stretch for a very long time; the system only resets when the entire macro-structure reaches its final binary breaking point (hyperinflation or depression).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
