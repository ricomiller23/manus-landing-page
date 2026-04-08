import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-black">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="section-padding border-b-2 lg:border-b-0 lg:border-r-2 border-black flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-none">
            Turn content <br /> into usable <br /> knowledge.
          </h1>
          <p className="text-xl mb-12 max-w-md">
            Paste a link, upload a file, or drop in text. Get structured insights in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="brutalist-button py-4 px-8 text-lg">Try it now</button>
            <button className="brutalist-button-outline py-4 px-8 text-lg">See example</button>
          </div>
        </div>
        
        <div className="bg-black text-cream p-0 overflow-hidden relative min-h-[400px]">
          <div className="absolute inset-0 grid grid-cols-2">
            {/* Raw Content Side */}
            <div className="p-8 border-r border-cream/20 flex flex-col gap-4 opacity-50 overflow-hidden">
              <div className="text-[10px] font-mono leading-tight">
                [RAW_INPUT_0912]
                "The study conducted by the Institute of Information Overload suggests that the average knowledge worker spends approximately 2.5 hours per day searching for information rather than synthesizing it. This inefficiency leads to a cumulative loss of productivity that is estimated at... [CONTINUED] ..."
                "Note: Make sure to check the PDF for the specific metrics regarding the 2024 cohort. There's also a video recording of the interview with Dr. Chen that needs to be transcribed. The transcription is messy and contains a lot of filler words- um, like, you know..."
              </div>
              <div className="h-2 w-full bg-cream/10"></div>
              <div className="h-2 w-3/4 bg-cream/10"></div>
              <div className="h-2 w-full bg-cream/10"></div>
            </div>
            
            {/* Structured Output Side */}
            <div className="p-8 flex flex-col gap-6 bg-accent text-black">
              <div className="text-xs font-bold uppercase tracking-widest border-b border-black pb-2">Manus Output: Synthesis</div>
              <div className="space-y-4">
                <div>
                  <div className="font-bold text-sm uppercase">Key Metrics</div>
                  <ul className="text-sm list-none space-y-1">
                    <li>• 2.5h/day search time</li>
                    <li>• 31% Productivity deficit</li>
                  </ul>
                </div>
                <div>
                  <div className="font-bold text-sm uppercase">Actionable Steps</div>
                  <ul className="text-sm list-none space-y-1">
                    <li>1. Centralize source data</li>
                    <li>2. Automate extraction</li>
                  </ul>
                </div>
                <div className="mt-8 border-2 border-black p-2 text-center text-xs font-bold uppercase">
                  Verified by AI
                </div>
              </div>
            </div>
          </div>
          
          {/* Bauhaus Geometric Element */}
          <div className="absolute bottom-4 right-4 w-12 h-12 bg-black border-2 border-accent"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
