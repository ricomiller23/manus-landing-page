import React from 'react';

const Process: React.FC = () => {
  const steps = [
    { num: '01', title: 'Input content', desc: 'Paste link or upload file.' },
    { num: '02', title: 'AI processes it', desc: 'Extracting signal from noise.' },
    { num: '03', title: 'Get structured output', desc: 'Usable knowledge in seconds.' },
  ];

  return (
    <section className="w-full border-b-2 border-black">
      <div className="section-padding border-b-2 border-black">
        <h2 className="text-4xl font-bold uppercase tracking-tight">How it works</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3">
        {steps.map((step, idx) => (
          <div key={idx} className={`p-12 border-b-2 md:border-b-0 ${idx < 2 ? 'md:border-r-2' : ''} border-black`}>
            <div className="text-5xl font-bold mb-6 text-accent">{step.num}</div>
            <h3 className="text-xl font-bold uppercase mb-2">{step.title}</h3>
            <p className="text-sm font-medium">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
