import React from 'react';

const FinalCTA: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-black bg-accent">
      <div className="section-padding flex flex-col items-center gap-12 text-center">
        <h2 className="text-5xl md:text-8xl font-black uppercase leading-none tracking-tighter">
          Stop consuming.<br />Start extracting.
        </h2>
        <button className="brutalist-button py-6 px-16 text-2xl border-2 border-black">
          Try Manus
        </button>
      </div>
    </section>
  );
};

export default FinalCTA;
