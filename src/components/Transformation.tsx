import React from 'react';

const Transformation: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-black bg-cream">
      <div className="section-padding border-b-2 border-black flex justify-between items-end">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold leading-none">
            Example <br /> output.
          </h2>
        </div>
        <div className="hidden md:block text-right uppercase font-bold text-xs tracking-widest opacity-50">
          Scaling knowledge <br /> with precision
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Input Column */}
        <div className="p-12 border-b-2 lg:border-b-0 lg:border-r-2 border-black flex flex-col gap-8">
          <div className="bg-black text-cream px-4 py-2 inline-block self-start font-bold uppercase text-xs">
            Input Content
          </div>
          <div className="font-bold text-3xl uppercase tracking-tighter">
            "1 Hour video or <br /> long article"
          </div>
          <div className="space-y-4 opacity-40 select-none">
            <div className="h-4 bg-black w-full"></div>
            <div className="h-4 bg-black w-11/12"></div>
            <div className="h-4 bg-black w-full"></div>
            <div className="h-4 bg-black w-10/12"></div>
            <div className="h-4 bg-black w-full"></div>
            <div className="h-4 bg-black w-9/12"></div>
            <div className="h-4 bg-black w-full"></div>
            <div className="h-4 bg-black w-11/12"></div>
          </div>
          <div className="mt-auto pt-8 border-t border-black/10 flex items-center justify-between text-xs font-bold uppercase">
            <span>High Density Noise</span>
            <span>Unprocessed</span>
          </div>
        </div>

        {/* Output Column */}
        <div className="p-12 flex flex-col gap-10 bg-white">
          <div className="bg-accent text-black px-4 py-2 inline-block self-start font-bold uppercase text-xs">
            Manus Extraction
          </div>
          
          <div className="space-y-12">
            {/* Key Ideas */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="font-bold uppercase text-xs tracking-widest md:pt-1">Key Ideas</div>
              <div className="md:col-span-3 space-y-4">
                <div className="p-4 border-2 border-black font-bold uppercase text-sm">
                  Foundational Cognitive Load Theory
                </div>
                <div className="p-4 border-2 border-black font-bold uppercase text-sm">
                  Neural Plasticity in High-Stakes Environments
                </div>
              </div>
            </div>

            {/* Actionable Takeaways */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="font-bold uppercase text-xs tracking-widest md:pt-1">Actionable</div>
              <div className="md:col-span-3">
                <ul className="list-none space-y-2 font-medium text-sm">
                  <li className="flex gap-2"><span className="font-bold bg-black text-white px-1">1</span> Implement 90-minute deep work cycles</li>
                  <li className="flex gap-2"><span className="font-bold bg-black text-white px-1">2</span> Use binary decision matrices for triage</li>
                  <li className="flex gap-2"><span className="font-bold bg-black text-white px-1">3</span> Minimize UI friction to reduce neural drain</li>
                </ul>
              </div>
            </div>

            {/* Important Quotes */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="font-bold uppercase text-xs tracking-widest md:pt-1">Quotes</div>
              <div className="md:col-span-3">
                <div className="border-l-4 border-accent pl-4 italic font-bold">
                  "Efficiency is not doing more; it is removing everything that does not matter."
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-8 border-t border-black/10 flex items-center justify-between text-xs font-bold uppercase">
            <span>Structured Signal</span>
            <span className="text-accent animate-pulse">Extraction Complete</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transformation;
