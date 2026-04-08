import React from 'react';

const Transformation: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-black bg-cream">
      <div className="section-padding border-b-2 border-black flex justify-between items-end">
        <div>
          <h2 className="text-4xl md:text-6xl font-black uppercase leading-none">
            Extraction <br /> & Synthesis.
          </h2>
        </div>
        <div className="hidden md:block text-right uppercase font-bold text-xs tracking-widest opacity-50 italic">
          High-Contact Cognitive Logic
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Input Column */}
        <div className="p-12 border-b-2 lg:border-b-0 lg:border-r-2 border-black flex flex-col gap-8">
          <div className="bg-black text-cream px-4 py-2 inline-block self-start font-bold uppercase text-[10px] tracking-widest">
            Raw Input: Density High
          </div>
          <div className="font-bold text-2xl md:text-3xl uppercase tracking-tighter leading-tight italic">
            "20-Page scientific <br /> publication or <br /> 1 hour field study"
          </div>
          <div className="space-y-4 opacity-40 select-none">
            <div className="h-4 bg-black w-full"></div>
            <div className="h-4 bg-black w-11/12 text-[10px] font-mono p-1 overflow-hidden opacity-20">NOISE_DETECTION_OVERFLOW...</div>
            <div className="h-4 bg-black w-full"></div>
            <div className="h-4 bg-black w-10/12"></div>
            <div className="h-4 bg-black w-full"></div>
            <div className="h-4 bg-black w-9/12"></div>
          </div>
          <div className="mt-auto pt-8 border-t border-black/10 flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
            <span>UNSTRUCTURED NOISE</span>
            <span className="text-black/40">LATENCY: HIGH</span>
          </div>
        </div>

        {/* Output Column */}
        <div className="p-12 flex flex-col gap-10 bg-white relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent border-2 border-black rotate-12 opacity-10"></div>
          
          <div className="bg-accent text-black border-2 border-black px-4 py-2 inline-block self-start font-black uppercase text-[10px] tracking-widest">
            MyndSystem™ Optimized Output
          </div>
          
          <div className="space-y-12">
            {/* Core Mechanism Extraction */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="font-black uppercase text-[10px] tracking-widest md:pt-1">Mechanisms</div>
              <div className="md:col-span-3 space-y-4">
                <div className="p-4 border-2 border-black font-black uppercase text-sm bg-cream italic">
                  Oxidative Stress Resolution Pathway
                </div>
                <div className="p-4 border-2 border-black font-black uppercase text-sm bg-cream italic">
                  Neural Metabolic Clearance Cycle
                </div>
              </div>
            </div>

            {/* Actionable Insights */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="font-black uppercase text-[10px] tracking-widest md:pt-1">Insights</div>
              <div className="md:col-span-3">
                <ul className="list-none space-y-4 font-bold text-sm uppercase italic">
                  <li className="flex gap-3"><span className="w-1.5 h-1.5 bg-black mt-1.5"></span> 01: Prioritize deep sleep for neural reset</li>
                  <li className="flex gap-3"><span className="w-1.5 h-1.5 bg-black mt-1.5"></span> 02: Acute focus periods require restoration</li>
                </ul>
              </div>
            </div>

            {/* Citations */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="font-black uppercase text-[10px] tracking-widest md:pt-1">Citations</div>
              <div className="md:col-span-3">
                <div className="text-xs font-black uppercase opacity-60">
                  Backed by 21 Peer-Reviewed Studies <br /> 
                  <span className="text-accent underline">View full library</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-8 border-t border-black/10 flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
            <span>STRUCTURED SIGNAL</span>
            <span className="text-accent">EXTRACTION COMPLETE</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transformation;
