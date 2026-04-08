import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full section-padding bg-black text-cream">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <div className="text-3xl font-bold uppercase tracking-tighter mb-2">Manus</div>
          <p className="text-xs uppercase tracking-widest opacity-50">© 2026 Manus Intelligence Inc. <br /> All rights reserved.</p>
        </div>
        <div className="flex gap-12 font-bold uppercase text-sm">
          <a href="#" className="hover:text-accent transition-none">Twitter</a>
          <a href="#" className="hover:text-accent transition-none">Docs</a>
          <a href="#" className="hover:text-accent transition-none">Privacy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
