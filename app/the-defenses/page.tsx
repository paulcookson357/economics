import NotebookAudioPlayer from '../components/NotebookAudioPlayer';

export const metadata = {
  title: 'Module 06: The Defenses | The Living Model',
  description: 'Addressing the primary Keynesian and Technological criticisms of the macroeconomic framework.',
};

export default function Module06() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-8 py-20">
      <header className="mb-16 border-b border-white/10 pb-12">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium tracking-wide mb-6">
          Module 06
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Defenses.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
          Addressing the primary criticisms of the framework: The Keynesian fear of mass deflation and the supposed savior of technological deflation.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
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
                  <span>A deflationary clearing event would be severe today precisely because the dead wood has been artificially protected for 40 years.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 mt-0.5">02.</span>
                  <span>"Extend and pretend" policies do not heal the economy; akin to walking on a broken leg, they only ensure the eventual break is catastrophic.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 mt-0.5">03.</span>
                  <span>Free markets have a floor. Massive sidelined capital (like Warren Buffett's cash reserves) is waiting for realistic valuations to rapidly deploy and recover the economy.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 mt-0.5">04.</span>
                  <span>Technology is deflationary, but it mathematically cannot offset the sheer volume of fiat currency required to sustain the existing debt structure.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty order-1 xl:order-2">
          
          <div className="space-y-12 mt-12">
            
            {/* Criticism 1 Block */}
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-white">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 text-sm font-bold border border-blue-500/30">1</span>
                Criticism 1: The Keynesian Fear
              </h2>
              <p className="leading-relaxed mb-8 p-4 bg-black/20 border-l-2 border-blue-500/50 rounded-r-lg text-gray-300">
                <strong className="text-white">The Critique:</strong> Mainstream economists argue that deliberately allowing a recessionary "clearing event" (letting zombie companies and bad debt fail) would not just clear underbrush—it would trigger an unstoppable deflationary spiral, destroying the interconnected global banking system. Therefore, governments must intervene.
              </p>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-medium text-blue-300 mb-3 flex items-center gap-3">
                    <span className="h-px w-6 bg-blue-500/50 inline-block"></span>
                    The Broken Leg Analogy
                  </h3>
                  <p className="leading-relaxed">
                    The framework does not deny that a clearing event today would be severe. It would be devastating entirely <em>because</em> central banks have prevented natural clearing for 40 years. The current policy of "extend and pretend"—rolling over bad debt and subsidizing highly leveraged entities—does not solve the underlying insolvency. It is the macroeconomic equivalent of forcing a patient to walk continuously on a broken leg. The pain is temporarily masked by painkillers (liquidity injections), but the structural damage worsens every day, guaranteeing that when the leg finally gives out, the break will be fatal rather than healable. The sooner the free market is allowed to clear the malinvestment, the quicker the genuine recovery begins.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-blue-300 mb-3 flex items-center gap-3">
                    <span className="h-px w-6 bg-blue-500/50 inline-block"></span>
                    The Warren Buffett Floor
                  </h3>
                  <p className="leading-relaxed">
                    The Keynesian fear assumes that a clearing event equals a permanent vortex to zero. This ignores the reality of free markets: they have a floor. Currently, massive pools of dry powder—exemplified by Warren Buffett holding record levels of cash—are sitting deliberately on the sidelines. Why? Because assets are artificially inflated by central bank policy. These capital reserves are precisely waiting for a clearing event. Once prices drop back to reality (where assets reflect their actual productive value), that capital will deploy rapidly. The sharper the drop, the faster the productive capital enters the market, driving a genuine, un-leveraged recovery.
                  </p>
                </div>
              </div>
            </div>

            {/* Criticism 2 Block */}
            <div className="p-8 rounded-2xl bg-blue-950/20 border border-blue-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-white">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-black text-sm font-bold shadow-[0_0_10px_rgba(59,130,246,0.5)]">2</span>
                Criticism 2: Technological Deflation
              </h2>
              <p className="leading-relaxed mb-8 p-4 bg-black/20 border-l-2 border-blue-500/50 rounded-r-lg text-blue-100/90 italic">
                <strong className="text-white font-semibold not-italic">The Critique:</strong> Historically, technology is the ultimate deflationary force, making goods and services exponentially cheaper. Why does the model ignore technology as the saving grace that will naturally lower the cost of living and absorb the debt?
              </p>
              
              <div>
                <h3 className="text-xl font-medium text-white mb-3 flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  A Drop in the Ocean of Debasement
                </h3>
                <p className="leading-relaxed text-gray-300">
                  Technology is indeed entirely productive and inherently deflationary, providing year-over-year efficiencies. However, the critical flaw in the technological savior argument is one of scale. While technology makes the production of a television or a software service cheaper, that deflationary force simply does not make up enough of the core "basket of goods" to offset the sheer, staggering volume of fiat currency debasement required to keep the debt system afloat. 
                  <br/><br/>
                  The reduction in the cost of consumer electronics or digital services cannot mathematically counteract the geometric inflation of the primary debt vessels: housing, healthcare, and education. Technology is fighting a noble deflationary battle, but it is ultimately overwhelmed by the structural requirement of the fiat core to perpetually inflate the money supply.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
