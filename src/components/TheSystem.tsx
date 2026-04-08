import React from 'react';

const TheSystem: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-black bg-cream">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Header */}
        <div className="section-padding border-b-2 lg:border-b-0 lg:border-r-2 border-black flex flex-col justify-between italic">
          <div>
            <div className="bg-black text-cream px-3 py-1 inline-block font-bold uppercase text-xs mb-8 transition-none">
              Why a system?
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase leading-none">
              Your brain runs <br /> 24 hours a day.
            </h2>
          </div>
          <div className="mt-12 text-sm font-bold uppercase tracking-widest opacity-50">
            Phase Detection Active
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col">
          {/* Daytime Section */}
          <div className="section-padding border-b-2 border-black bg-white">
            <h3 className="text-2xl font-black uppercase mb-4 flex items-center gap-2">
              <span className="w-4 h-4 bg-accent border-2 border-black"></span>
              Activation (Daytime)
            </h3>
            <p className="font-medium text-lg mb-6">
              Most nootropics address one phase—a pre-workout boost or a study session—and ignore the rest. MyndMed™ supports how your brain thinks under real-world demand.
            </p>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-black uppercase italic">
              <div className="p-2 border border-black/10 tracking-widest">Focused cognition</div>
              <div className="p-2 border border-black/10 tracking-widest">Real-world demand</div>
            </div>
          </div>

          {/* Nighttime Section */}
          <div className="section-padding bg-black text-cream">
            <h3 className="text-2xl font-black uppercase mb-4 flex items-center gap-2">
              <span className="w-4 h-4 bg-white border-2 border-black"></span>
              Restoration (Nighttime)
            </h3>
            <p className="font-medium text-lg mb-6 opacity-80">
              While you rest, the brain enters a critical recovery phase: repair, stress resolution, and metabolic clearance. MyndShield™ supports these overnight processes.
            </p>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-black uppercase italic opacity-40">
              <div className="p-2 border border-cream/20 tracking-widest">Neural Reset</div>
              <div className="p-2 border border-cream/20 tracking-widest">Repair Cycle</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheSystem;
