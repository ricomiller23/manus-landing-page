import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="w-full border-b-2 border-black sticky top-0 bg-cream z-50">
      <div className="flex justify-between items-center h-16 section-padding py-0">
        <div className="text-2xl font-black uppercase tracking-tighter flex items-center gap-2">
          <span className="w-6 h-6 bg-black flex items-center justify-center text-cream text-[10px] italic">MS</span>
          MYNDSYSTEM™
        </div>
        <div className="hidden md:flex gap-8 text-xs font-black uppercase tracking-widest">
          <a href="#" className="hover:text-accent underline decoration-2 underline-offset-4">The System</a>
          <a href="#" className="hover:text-accent">Metaphysics</a>
          <a href="#" className="hover:text-accent">Pricing</a>
        </div>
        <button className="brutalist-button px-4 py-2 text-xs font-black uppercase">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
