export const metadata = {
  title: 'Presentation: The Architecture of Demise | The Living Model',
  description: 'A slideshow presentation exploring the macroeconomic mechanics of fiat decay.',
};

export default function PresentationPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto px-8 py-20 h-full flex flex-col">
      <header className="mb-8 border-b border-white/10 pb-8 shrink-0">
        <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium tracking-wide mb-6">
          Slideshow Presentation
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-4 font-outfit">
          The Architecture of Demise
        </h1>
        <p className="text-lg text-gray-400 font-light leading-relaxed max-w-2xl">
          Visualizing the structural failure of the fiat debt engine and its socioeconomic impact.
        </p>
      </header>

      {/* PDF Embed Container - Flex grow to take up remaining height */}
      <div className="flex-grow w-full rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl shadow-cyan-900/10 min-h-[600px] xl:min-h-[800px]">
        {/* Using standard object tag for PDF embedding which leverages the browser's high-quality native PDF viewer */}
        <object 
          data="/powerpoint/The_Architecture_of_Demise.pdf#view=FitH" 
          type="application/pdf" 
          className="w-full h-full"
        >
          {/* Fallback if the browser doesn't support native PDF embedding */}
          <div className="p-12 text-center text-gray-400 h-full flex flex-col items-center justify-center">
            <p className="mb-4">It appears your browser doesn't support native PDF rendering.</p>
            <a 
              href="/powerpoint/The_Architecture_of_Demise.pdf" 
              className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors font-medium inline-block"
              download
            >
              Download Presentation (PDF)
            </a>
          </div>
        </object>
      </div>
    </div>
  );
}
