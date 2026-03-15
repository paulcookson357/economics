import NotebookAudioPlayer from '../components/NotebookAudioPlayer';

export const metadata = {
  title: 'Module 02: The Debt Cycle Necessity | The Living Model',
  description: 'Why post-1971 fiat economies are structurally trapped into geometric debt expansion to survive.',
};

export default function Module02() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-8 py-20">
      <header className="mb-16 border-b border-white/10 pb-12">
        <div className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium tracking-wide mb-6">
          Module 02
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Debt Cycle Necessity.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
          Why post-1971 fiat economies are structurally trapped into geometric debt expansion to survive.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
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
                  <span>Political horizons (4-year cycles) are structurally misaligned with long-term economic health.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-0.5">02.</span>
                  <span>The system operates on a binary course: Hyperinflation via continuous printing, or Depression via debt stalling.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-0.5">03.</span>
                  <span>Confidence will likely shatter not through public realization, but through sheer institutional financial attrition.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <h2 className="text-2xl font-semibold mb-6">Core Premise</h2>
          <p className="mb-8 leading-relaxed">
            The post-1971 fiat economy is fundamentally a confidence game built entirely on the continuous expansion of debt. Because modern currency has no underlying asset backing, the entire economic structure collapses if the creation of new debt ceases. Therefore, to achieve continuous GDP growth, the system <em>requires</em> the perpetual acceleration of borrowing.
          </p>

          <div className="space-y-12 mt-12">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-purple-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-purple-500/50 inline-block"></span>
                The Political Misalignment
              </h3>
              <p className="leading-relaxed">
                Elected officials operate on short-term horizons. They are incentivized solely to maximize immediate, visible growth to secure re-election, making them inherently hostile to any policy that prioritizes long-term stability at the cost of short-term pain.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h3 className="text-xl font-medium text-purple-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-purple-500/50 inline-block"></span>
                The Confidence Catalyst
              </h3>
              <p className="leading-relaxed">
                The breaking point will likely not come from mass public education. Instead, the catalyst is sheer financial attrition—the moment the institutions holding the debt can simply no longer physically or financially absorb further leverage.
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
                While Politicians are driven by re-election, Central Banks are driven by survival. The Central Bank does not necessarily want to encourage endless new debt. However, because the economy is already structured intensely on leverage, allowing natural, high penalty rates to clear out "Zombie" entities threatens to collapse the entire healthy banking system with them.
              </p>
              <p className="leading-relaxed mt-4 p-4 border-l-2 border-purple-500/50 bg-black/20 text-purple-100/90 italic">
                They are forced to cut rates not to blindly encourage new borrowing, but to prevent the crushing weight of existing systemic debt from taking down the entire system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
