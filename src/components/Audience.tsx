import React from 'react';

const Audience: React.FC = () => {
  const users = ["Researchers", "Investors", "Builders", "Heavy content consumers"];

  return (
    <section className="w-full border-b-2 border-black">
      <div className="grid grid-cols-1 md:grid-cols-4">
        <div className="md:col-span-1 p-12 bg-black text-cream border-b-2 md:border-b-0 md:border-r-2 border-black">
          <h2 className="text-3xl font-bold uppercase leading-none">Who this is for.</h2>
        </div>
        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2">
          {users.map((user, idx) => (
            <div key={idx} className={`p-12 border-b-2 md:border-b-0 ${idx % 2 === 0 ? 'sm:border-r-2' : ''} border-black flex items-center`}>
              <span className="text-2xl font-bold uppercase tracking-tight">{user}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Audience;
