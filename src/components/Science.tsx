import React from 'react';

const Science: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-black bg-cream">
      <div className="section-padding bg-black text-cream border-b-2 border-black flex justify-between items-end">
        <div>
          <h2 className="text-5xl md:text-8xl font-black uppercase leading-none">
            Science & <br /> Research.
          </h2>
        </div>
        <div className="text-right hidden md:block">
          <div className="text-xs font-black uppercase tracking-widest bg-accent text-black px-2 py-1 mb-2">Evidence-Based</div>
          <div className="text-[10px] font-bold uppercase opacity-50 tracking-widest">Foundational Formulations</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        {[
          { metric: "21", label: "Peer-Reviewed Studies", detail: "Every mechanism is substantiated by published research from reputable journals." },
          { metric: "07", label: "Cognitive Mechanisms", detail: "Formulas are designed to support specific biological pathways at different speeds." },
          { metric: "100%", label: "Transparent Citations", detail: "We believe you deserve to know exactly what the evidence says. No hidden filler." }
        ].map((item, idx) => (
          <div key={idx} className={`p-12 border-b-2 md:border-b-0 ${idx < 2 ? 'md:border-r-2' : ''} border-black flex flex-col items-center text-center`}>
            <div className="text-7xl font-black uppercase mb-4 tracking-tighter">{item.metric}</div>
            <h3 className="text-xl font-bold uppercase mb-4 text-accent">{item.label}</h3>
            <p className="text-sm font-medium leading-relaxed opacity-70 italic uppercase">{item.detail}</p>
          </div>
        ))}
      </div>
      
      {/* Bauhaus Divider */}
      <div className="h-4 w-full bg-accent border-t-2 border-black"></div>
    </section>
  );
};

export default Science;
