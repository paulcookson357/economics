import NotebookAudioPlayer from '../components/NotebookAudioPlayer';

export const metadata = {
  title: 'Module 01: The Productivity Mirage | The Living Model',
  description: 'An exploration of how artificially low interest rates functionally suppress genuine economic fitness and innovation.',
};

export default function Module01() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-8 py-20">
      <header className="mb-16 border-b border-white/10 pb-12">
        <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium tracking-wide mb-6">
          Module 01
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Productivity Mirage.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
          An exploration of how artificially low interest rates functionally suppress genuine economic fitness and innovation.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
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
                  <span>Cheap money removes the imperative for structural optimization.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-400 mt-0.5">02.</span>
                  <span>Political pressure drives Central Banks to avoid necessary recessionary clearing.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-400 mt-0.5">03.</span>
                  <span>Lending to distressed entities naturally demands a massive penalty rate. Subverting this creates the mirage.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          <h2 className="text-2xl font-semibold mb-6">Core Premise</h2>
          <p className="mb-8 leading-relaxed">
            Productivity growth is functionally suppressed by artificially low interest rates. When capital becomes inexpensive, the imperative for businesses and consumers to innovate, optimize, or increase genuine productive output is removed. Cheap money acts as a substitute for real economic fitness.
          </p>

          <div className="space-y-12 mt-12">
            <div>
              <h3 className="text-xl font-medium text-indigo-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-indigo-500/50 inline-block"></span>
                The Analogy of the Loosened Belt
              </h3>
              <p className="leading-relaxed">
                Instead of undergoing the difficult process of structural improvement, the economy is simply permitted to expand its borrowing capacity (loosening the belt). This creates the illusion of growth while masking underlying stagnation.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-medium text-indigo-300 mb-3 flex items-center gap-3">
                <span className="h-px w-6 bg-indigo-500/50 inline-block"></span>
                The Forest Fire Analogy
              </h3>
              <p className="leading-relaxed">
                Recessions serve an essential biological function, akin to winter or a clearing forest fire. By constantly intervening with rate cuts to avoid recessions, policy makers preserve zombie companies and misallocated capital, preventing healthy new growth.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-indigo-950/20 border border-indigo-500/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
              <h3 className="text-xl font-medium text-white mb-3">
                The True Role of the Lender of Last Resort
              </h3>
              <p className="leading-relaxed">
                Basic risk logic dictates that lending to un-creditworthy entities requires a <strong>high penalty rate</strong>. The core failure occurs when Central Banks do the exact opposite: they drop rates to zero to save distressed entities, subsidizing bad debt across the entire economy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
