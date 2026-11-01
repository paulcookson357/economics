import React from 'react';
import MacroChart from '../../components/MacroChart';
import { 
  ukProductivityPuzzleData, 
  ukProductivityPuzzleSeries, 
  ukProductivityPuzzleStats 
} from '../../data/macroDatasets';

export const metadata = {
  title: 'Dispatch 02: Output vs. Productivity | The Living Model',
  description: 'The political class deliberately conflates an increase in economic Output with a rise in true Productivity to mask structural decline.',
};

export default function OutputVsProductivity() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto px-8 py-20">
      <header className="mb-16 border-b border-white/10 pb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="inline-block px-3 py-1 rounded-full bg-zinc-500/10 border border-zinc-500/20 text-zinc-400 text-sm font-medium tracking-wide">
            Dispatch 02
          </div>
          <span className="text-gray-500 font-mono text-sm tracking-widest uppercase">Mental Model</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-outfit">
          Output vs. Productivity
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed">
          Why "GDP Growth" does not mean your country is actually improving, and how the political class uses brute-force inputs to mask a dying economic engine.
        </p>
      </header>

      <div className="prose prose-invert prose-lg max-w-none prose-p:text-gray-300 prose-headings:text-white prose-headings:font-outfit text-pretty">
        
        <div className="space-y-12">
          
          <div>
            <h2 className="text-2xl font-semibold mb-6">The Five Factors of the Fiat Engine</h2>
            <p className="leading-relaxed mb-6">
              To understand how an economy works, we look at the classic factors of production—plus the fiat lubricant. The formula is simple: bring these elements together, and you generate <strong>Output</strong> (measured mathematically as GDP).
            </p>
            <ul className="list-disc pl-6 space-y-3 mb-6 text-gray-300">
              <li><strong>Land & Physical Resources:</strong> The physical space, energy, and materials needed to construct and transact.</li>
              <li><strong>Labor:</strong> The human muscle, cognitive capacity, and time applied to the work.</li>
              <li><strong>Capital:</strong> The financing, machinery, computing infrastructure, and tools required.</li>
              <li><strong>Entrepreneurship:</strong> The human drive that organizes the first three to solve a real problem.</li>
              <li><strong>Currency:</strong> The oil in the engine—the medium of exchange that allows the transaction to settle seamlessly.</li>
            </ul>
            <p className="leading-relaxed">
              If any of these factors are missing, output is depressed. If you want to artificially increase total headline output, you simply throw more brute inputs into the machine. 
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
            <h2 className="text-2xl font-semibold mb-6 text-white">The Great Conflation</h2>
            <p className="leading-relaxed mb-6">
              The overarching deception of the modern political era is the deliberate conflation of <strong>Output</strong> (Gross Domestic Product) with true <strong>Productivity</strong>. 
            </p>
            <p className="leading-relaxed">
              <em>Output</em> is merely the total gross volume of goods and services produced. If your nation imports 1,500,000 workers or issues $1 Trillion in consumer credit, headline national output will mathematically rise.
            </p>
            <p className="leading-relaxed text-white font-medium mt-6">
              Neither of those brute-force injections means the nation became more <em>Productive</em>. 
            </p>
            <p className="leading-relaxed mt-6">
              True Productivity is executing the <em>same</em> output for a <em>lower</em> input. It is the realm of efficiency, technological leverage, and structural optimization.
            </p>
          </div>

          {/* Empirical Macro Chart */}
          <div className="not-prose my-10">
            <MacroChart
              title="The Productivity Illusion: UK Headline GDP vs Hours Worked vs Output Per Hour (2007–2024)"
              subtitle="Official Office for National Statistics (ONS) data illustrates the 'productivity puzzle'. While headline GDP rose +22%, real output per hour worked inched up just 4% across 17 years. 82% of all headline output growth was achieved simply by working more hours and adding more bodies."
              type="line"
              data={ukProductivityPuzzleData}
              series={ukProductivityPuzzleSeries}
              source="UK Office for National Statistics (ONS) Productivity & Labour Market Statistics"
              sourceUrl="https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/labourproductivity"
              statCallouts={ukProductivityPuzzleStats}
              themeColor="zinc"
            />
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6">The Analogy of the Bakery</h2>
            <p className="leading-relaxed mb-6">
              Consider a bakery staffed by one master baker producing 100 loaves of bread each morning.
            </p>
            <p className="leading-relaxed mb-6">
              If the owner wants to double output to 200 loaves, there are two distinct paths:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 not-prose">
              <div className="p-6 rounded-xl bg-zinc-900/60 border border-zinc-700/50">
                <h3 className="text-base font-semibold text-rose-300 mb-2">Path A: The Brute Force Input (Output)</h3>
                <p className="text-sm text-gray-300">
                  Hire a second baker and build a second wood-fired oven. The bakery now outputs 200 loaves, but unit costs are identical. The bakery is no more efficient; it is simply larger.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-zinc-900/60 border border-zinc-700/50">
                <h3 className="text-base font-semibold text-emerald-300 mb-2">Path B: The Innovation (Productivity)</h3>
                <p className="text-sm text-gray-300">
                  The original baker designs an automated conveyor oven that allows one human to bake 200 loaves in half the time. The cost per loaf collapses, freeing surplus capital to lower prices or raise wages.
                </p>
              </div>
            </div>
            <p className="leading-relaxed">
              Western governments have completely abandoned Path B in favor of Path A. Because structural productivity requires allowing bad businesses to fail and taking long-term capital risks, politicians choose the quick fix: injecting debt and immigration to inflate headline output numbers, while individual prosperity rots from within.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
