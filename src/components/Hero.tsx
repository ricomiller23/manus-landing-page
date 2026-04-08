import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-black">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="section-padding border-b-2 lg:border-b-0 lg:border-r-2 border-black flex flex-col justify-center">
          <div className="inline-block bg-black text-cream px-3 py-1 mb-6 text-xs font-bold uppercase tracking-widest self-start">
            Evidence-Based Intelligence
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-none">
            Designed for <br /> everyone. <br />
            <span className="text-accent underline decoration-4 underline-offset-8">24/7 Support.</span>
          </h1>
          <p className="text-xl mb-12 max-w-md font-medium">
            We started by building for UFC fighters who needed real protection and recovery from repeated impacts. Now, we've optimized that same biological coordination for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="brutalist-button py-4 px-8 text-lg">Try it now</button>
            <button className="brutalist-button-outline py-4 px-8 text-lg">See the science</button>
          </div>
        </div>
        
        <div className="bg-black text-cream p-0 overflow-hidden relative min-h-[500px] flex items-center justify-center">
          <div className="absolute inset-0 grid grid-rows-2 lg:grid-rows-1 lg:grid-cols-2">
            {/* Raw Input Illustration */}
            <div className="p-8 border-b lg:border-b-0 lg:border-r border-cream/20 opacity-40 flex flex-col justify-center overflow-hidden">
              <div className="text-[10px] font-mono leading-tight space-y-2">
                <p>[SOURCE: PEER_REVIEWED_JOURNAL_V42]</p>
                <p>"Multiple researchers observed that inflammation and oxidative stress are the common denominators in cognitive decline across all cohorts, regardless of age or occupation. The destination is often the same: reduced clarity and slower thinking..."</p>
                <div className="h-4 bg-cream/10 w-full mt-4"></div>
                <div className="h-4 bg-cream/10 w-3/4"></div>
                <div className="h-4 bg-cream/10 w-5/6"></div>
              </div>
            </div>
            
            {/* Structured MyndSystem Result */}
            <div className="p-8 flex flex-col justify-center bg-accent text-black relative">
              <div className="absolute top-4 right-4 text-[40px] font-black opacity-10">24/7</div>
              <div className="text-xs font-bold uppercase tracking-widest border-b-2 border-black pb-2 mb-6">Selection Active</div>
              <div className="space-y-6">
                <div>
                  <div className="font-black text-sm uppercase mb-1">MyndSystem™ Platform</div>
                  <p className="text-xs font-bold leading-tight">Coordinated formulas designed to support how your brain thinks, focuses, and performs under real-world demand.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-2 border-black p-3 bg-white">
                    <div className="text-[10px] font-black uppercase">MyndMed™</div>
                    <div className="text-lg font-black leading-none uppercase">Daytime <br /> Performance</div>
                  </div>
                  <div className="border-2 border-black p-3 bg-black text-white">
                    <div className="text-[10px] font-black uppercase">MyndShield™</div>
                    <div className="text-lg font-black leading-none uppercase">Nighttime <br /> Repair</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
