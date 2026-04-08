import React from 'react';

const Values: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-black">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="section-padding bg-black text-cream flex items-center border-b-2 md:border-b-0 md:border-r-2 border-black">
          <h2 className="text-4xl md:text-6xl font-bold leading-none">
            What this <br /> actually does.
          </h2>
        </div>
        <div className="section-padding flex flex-col justify-center">
          <ul className="space-y-6">
            {[
              "Extracts key ideas",
              "Removes noise",
              "Structures information clearly",
              "Outputs actionable summaries"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <span className="w-6 h-6 bg-accent border-2 border-black flex-shrink-0"></span>
                <span className="text-2xl font-bold uppercase tracking-tight">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Values;
