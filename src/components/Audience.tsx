import React from 'react';

const Audience: React.FC = () => {
  const personas = [
    {
      id: "Arena 01",
      title: "The Cage",
      desc: "Reaction time is everything. For fighters who need peak cognitive performance during competition and accelerated neural recovery between bouts."
    },
    {
      id: "Arena 02",
      title: "The Boardroom",
      desc: "Chronic stress leads to inflammation and slower thinking. For executives who need to maintain clarity and strategic depth under constant pressure."
    },
    {
      id: "Arena 03",
      title: "The Journey",
      desc: "Biological decline affects everyone—just at different speeds. For those focused on longevity and protecting cognitive clarity from the effects of time."
    }
  ];

  return (
    <section className="w-full border-b-2 border-black bg-cream overflow-hidden">
      <div className="section-padding border-b-2 border-black bg-black text-cream flex justify-between items-center">
        <h2 className="text-4xl font-black uppercase">Who it's for.</h2>
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">Arena Selection Matrix</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3">
        {personas.map((persona, idx) => (
          <div key={idx} className={`p-12 border-b-2 md:border-b-0 ${idx < 2 ? 'md:border-r-2' : ''} border-black flex flex-col gap-6 group hover:bg-accent hover:text-black transition-none cursor-default`}>
            <div className="text-xs font-black uppercase tracking-widest opacity-40 group-hover:opacity-100">{persona.id}</div>
            <h3 className="text-3xl font-black uppercase tracking-tighter">{persona.title}</h3>
            <p className="font-medium text-sm leading-relaxed opacity-70 group-hover:opacity-100 italic">
              {persona.desc}
            </p>
            <div className="mt-auto pt-8 flex">
              <div className="border-2 border-black px-4 py-2 text-xs font-black uppercase group-hover:bg-black group-hover:text-white transition-none">
                Select Persona
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Audience;
