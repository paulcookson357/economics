import React from 'react';

export const metadata = {
  title: 'Dispatch 01: The Salt Pot | The Living Model',
  description: 'Debunking the "Lost Money" myth of the 2008 GFC. Why rising house prices are merely a function of more currency chasing static assets.',
};

export default function TheSaltPot() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto px-8 py-20">
      <header className="mb-16 border-b border-white/10 pb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="inline-block px-3 py-1 rounded-full bg-zinc-500/10 border border-zinc-500/20 text-zinc-400 text-sm font-medium tracking-wide">
            Dispatch 01
          </div>
          <span className="text-gray-500 font-mono text-sm tracking-widest uppercase">Mental Model</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-outfit">
          The Salt Pot & The Lost Money Myth
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed">
          Why did $5 Trillion "disappear" during the 2008 GFC? The answer: It was never there to begin with.
        </p>
      </header>

      <div className="prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty">
        
        <div className="space-y-12">
          
          <div>
            <h2 className="text-2xl font-semibold mb-6">The 2008 Illusion</h2>
            <p className="leading-relaxed mb-6">
              Following the 2008 Global Financial Crisis, a common refrain among the general public was one of profound bewilderment: <em>"Where did all the money go?"</em> Trillions of dollars in housing and equity values evaporated almost overnight. In a physical world, if something vanishes, someone must have taken it.
            </p>
            <p className="leading-relaxed">
              This question exposes the most fundamental misunderstanding the public holds about the modern fiat economy: <strong>The fatal conflation of "Currency" with "Valuation."</strong> Because the working class interacts with the economy through their checking accounts—where £1 is always nominally £1—they project this bounded, physical logic onto macroeconomic asset prices. They believe that a house "valued" at £500,000 contains £500,000 of hardened currency stored within its bricks.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <svg className="w-6 h-6 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Analogy 1: The Street of Houses & Marginal Pricing
            </h2>
            <p className="leading-relaxed mb-6">
              Imagine a street with 10 identical houses. A decade ago, they all cost £100,000. For years, nobody moves. No money changes hands. The houses sit unchanged; they do not grow extra bedrooms, they do not sprout wings. 
            </p>
            <p className="leading-relaxed">
              Then, a bank allows a new buyer to take out a massively leveraged loan. That buyer purchases just <em>one</em> house on the street for £300,000. 
            </p>
            <p className="leading-relaxed text-white font-medium">
              Instantly, the other 9 homeowners look out their windows and declare: "Ah, my house is now worth £300,000!" 
            </p>
            <p className="leading-relaxed mt-6">
              On paper, £2,000,000 of new "value" has just been created across the street. But no actual money was added to the street. The "wealth" was entirely hallucinated based on the extreme debt leverage used to clear a single transaction at the margin. When the credit freezes—as it did in 2008—and the bank stops offering £300,000 loans, the value of the street instantaneously collapses back. No money was "lost," because the money was never there. It was just debt in a trench coat.
            </p>
          </div>

          {/* Visual Model: Marginal Pricing vs Actual Liquid Cash */}
          <div className="not-prose my-10 p-6 md:p-8 rounded-2xl bg-zinc-950/80 border border-white/10 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>THE MARGINAL VALUATION ILLUSION</span>
            </div>
            <h3 className="text-xl font-bold font-outfit text-white mb-4">Total Real Estate Paper Valuation vs Actual M1 Liquid Currency</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-xs text-zinc-400 font-mono mb-1">Total US Housing Market</div>
                <div className="text-2xl font-bold font-outfit text-white">$52.0 Trillion</div>
                <div className="text-xs text-amber-400/90 mt-1">Paper mark-to-market total</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-xs text-zinc-400 font-mono mb-1">Annual Housing Turnover</div>
                <div className="text-2xl font-bold font-outfit text-zinc-200">~3.8%</div>
                <div className="text-xs text-zinc-400 mt-1">Only 4M homes traded/yr</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-xs text-zinc-400 font-mono mb-1">Physical Currency in Circulation</div>
                <div className="text-2xl font-bold font-outfit text-cyan-400">$2.3 Trillion</div>
                <div className="text-xs text-zinc-400 mt-1">&lt;5% of housing paper "wealth"</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs text-zinc-300 leading-relaxed font-mono">
              <strong className="text-amber-300">Empirical Reality:</strong> Over 95% of national property wealth is a statistical derivative computed from the tiny 3.8% of marginal sales cleared each year using 30-year bank debt. If even 10% of owners simultaneously attempted to convert their homes into actual liquid cash, the market would instantly freeze.
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <svg className="w-6 h-6 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
              Analogy 2: The Salt Pot
            </h2>
            <p className="leading-relaxed mb-6">
              Similarly, people often marvel that their house has "gone up in value" even though they have done absolutely zero maintenance to it for ten years. 
            </p>
            <p className="leading-relaxed">
              To understand this, picture a group of people sitting around a dinner table. In the center is a single salt pot. 
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-6 text-gray-300">
              <li>Person A sells the salt pot to Person B for £5.</li>
              <li>A new bucket of currency is dumped onto the table by the central bank.</li>
              <li>Person B sells the salt pot to Person C for £10.</li>
              <li>Another bucket of currency floods the table.</li>
              <li>Person C sells it to Person D for £20.</li>
            </ul>
            <p className="leading-relaxed text-white font-medium">
              Look at the salt pot. Has it changed? No. It is the exact same inanimate object. It has not improved in utility or form. 
            </p>
            <p className="leading-relaxed mt-6">
              The asset hasn't become more valuable. The unit of measurement (the currency) has simply depreciated because there is vastly more of it in circulation chasing the exact same amount of physical salt pots. Therefore, you need a higher number of depreciated units to acquire the static asset.
            </p>
          </div>

          <div className="pt-8 border-t border-white/10">
            <h2 className="text-2xl font-semibold mb-6 text-white">The Final Reality</h2>
            <p className="leading-relaxed">
              When the general public understands that a rising house price is rarely a reflection of "gaining wealth," but rather a symptom of their currency aggressively depreciating in real time, the illusion of the modern fiat economy shatters. Asset price inflation is not prosperity; it is the silent theft of purchasing power engineered by a system that demands infinite debt expansion.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
