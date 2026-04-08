import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-cream border-t-2 border-black section-padding py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <div className="text-2xl font-black uppercase mb-4 tracking-tighter">MYNDSYSTEM™</div>
          <p className="text-xs font-bold uppercase tracking-widest opacity-40">© 2026 High-Performance Cognition. All rights reserved.</p>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest">
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>
          
          {/* Made with Manus Badge */}
          <div className="mt-4 flex items-center gap-2 bg-black text-cream px-3 py-2 text-[10px] font-black uppercase tracking-widest cursor-default">
            <span>Made with</span>
            <span className="bg-accent text-black px-1.5 py-0.5">MANUS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
