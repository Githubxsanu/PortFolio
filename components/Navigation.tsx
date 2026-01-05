
import React from 'react';

interface Props {
  activeSection: string;
}

const Navigation: React.FC<Props> = ({ activeSection }) => {
  const navItems = [
    { id: 'home', label: 'INDEX' },
    { id: 'skills', label: 'CORE_SPECS' },
    { id: 'projects', label: 'ARCHIVES' },
    { id: 'terminal', label: 'COMM_LINK' },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-end gap-6 group">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollTo(item.id)}
          className="flex items-center gap-4 group/item"
        >
          <span 
            className={`text-[10px] font-mono tracking-widest transition-all duration-300 opacity-0 group-hover/item:opacity-100 ${
              activeSection === item.id ? 'text-cyan-400' : 'text-gray-500'
            }`}
          >
            {item.label}
          </span>
          <div 
            className={`w-1 transition-all duration-300 ${
              activeSection === item.id 
                ? 'h-8 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]' 
                : 'h-4 bg-white/10 group-hover/item:bg-white/30'
            }`} 
          />
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
