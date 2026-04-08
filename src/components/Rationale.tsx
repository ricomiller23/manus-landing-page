import React from 'react';

const Rationale: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-black flex flex-col items-center justify-center text-center section-padding bg-cream">
      <h2 className="text-3xl font-bold uppercase mb-8">Why this exists</h2>
      <p className="text-4xl md:text-6xl font-black uppercase leading-none max-w-4xl">
        Most content wastes your time.<br />
        <span className="bg-black text-cream px-2">This extracts what matters.</span>
      </p>
    </section>
  );
};

export default Rationale;
