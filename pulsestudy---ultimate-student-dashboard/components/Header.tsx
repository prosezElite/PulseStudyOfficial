
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full fixed top-4 left-0 z-40 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center text-slate-900 font-bold text-lg">
            P
          </div>
          <div>
            <div className="text-sm font-semibold text-white">PulseStudy</div>
            <div className="text-xs text-slate-400 -mt-0.5">Ultimate Student Dashboard</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-2 text-sm">
          <a href="#tools" className="px-3 py-2 rounded-lg hover:bg-white/10 transition-colors duration-200">Tools</a>
          <a href="#ai-solver" className="px-3 py-2 rounded-lg hover:bg-white/10 transition-colors duration-200">AI Solver</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
