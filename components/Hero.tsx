
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [glitchText, setGlitchText] = useState('SUDHANSHU SHEKHAR');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered) return;
    const interval = setInterval(() => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+';
      const scrambled = 'SUDHANSHU SHEKHAR'.split('').map(char => 
        Math.random() > 0.8 ? chars[Math.floor(Math.random() * chars.length)] : char
      ).join('');
      setGlitchText(scrambled);
    }, 80);
    return () => {
      clearInterval(interval);
      setGlitchText('SUDHANSHU SHEKHAR');
    };
  }, [isHovered]);

  return (
    <div className="relative flex flex-col items-center justify-center h-screen px-4 overflow-hidden">
      <div className="absolute top-1/4 left-10 opacity-10 font-mono text-xs hidden lg:block">
        [SYSTEM_LOG: HELLO_WORLD]<br/>
        [STATUS: ONLINE]<br/>
        [ENCRYPTION: AES-256]<br/>
        [LOC: 28.6139° N, 77.2090° E]
      </div>
      
      <div className="z-20 text-center space-y-6">
        <h2 className="text-cyan-500 font-mono tracking-[0.3em] text-sm md:text-base animate-pulse">
          &lt;SECURITY_ENGINEER /&gt;
        </h2>
        <h1 
          className="text-5xl md:text-8xl font-black tracking-tighter cursor-default select-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {glitchText}
        </h1>
        <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl font-light leading-relaxed">
          I am deeply focused on <span className="text-white font-semibold">Cybersecurity</span> and <span className="text-white font-semibold">Cryptography</span>. 
          Building secure systems with <span className="text-cyan-400 font-mono italic">Java</span> and tackling complexity through advanced <span className="text-cyan-400 font-mono italic">DSA</span>.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <button 
            onClick={() => document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-black font-bold font-mono transition-all rounded-sm transform hover:scale-105"
          >
            INITIALIZE_CHAT
          </button>
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 border border-cyan-500/30 hover:border-cyan-500 text-cyan-500 font-mono transition-all rounded-sm bg-cyan-500/5"
          >
            VIEW_REPOS
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-cyan-500 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
