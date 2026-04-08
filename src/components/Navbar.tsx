import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="w-full border-b-2 border-black sticky top-0 bg-cream z-50">
      <div className="flex justify-between items-center px-6 md:px-12 py-4">
        <div className="text-2xl font-bold tracking-tighter uppercase">Manus</div>
        <div className="hidden md:flex gap-8 items-center bg-black text-cream px-1 py-1">
          <button className="brutalist-button py-2 px-4 text-sm">Try it now</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
