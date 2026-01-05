
import React from 'react';
import { Skill } from '../types';

const skills: Skill[] = [
  { name: 'Cryptography (AES, RSA)', level: 90, category: 'Security' },
  { name: 'Network Security', level: 85, category: 'Security' },
  { name: 'Penetration Testing', level: 80, category: 'Security' },
  { name: 'Java Programming', level: 95, category: 'Languages' },
  { name: 'Data Structures', level: 92, category: 'Concepts' },
  { name: 'Algorithms', level: 88, category: 'Concepts' },
  { name: 'Spring Boot', level: 75, category: 'Languages' },
  { name: 'Linux Hardening', level: 82, category: 'Security' },
];

const SkillBar: React.FC<{ skill: Skill }> = ({ skill }) => (
  <div className="group space-y-2">
    <div className="flex justify-between items-end">
      <span className="text-xs font-mono text-gray-500 group-hover:text-cyan-400 transition-colors uppercase tracking-widest">
        {skill.name}
      </span>
      <span className="text-[10px] font-mono text-gray-600">
        {skill.level}%
      </span>
    </div>
    <div className="h-1.5 w-full bg-white/5 overflow-hidden">
      <div 
        className="h-full bg-cyan-500/50 group-hover:bg-cyan-400 transition-all duration-1000"
        style={{ width: `${skill.level}%` }}
      />
    </div>
  </div>
);

const Skills: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <h2 className="text-4xl font-black italic tracking-tighter flex items-center gap-4">
            <span className="text-cyan-500">SYSTEM</span> DIAGNOSTICS
          </h2>
          <p className="text-gray-500 font-mono text-sm leading-relaxed max-w-md">
            Analysis of technical capabilities across security infrastructures and backend architectures. 
            All modules operating at peak performance.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border border-white/5 bg-white/2 rounded-md">
              <div className="text-cyan-500 font-mono text-2xl font-bold">200+</div>
              <div className="text-gray-600 font-mono text-[10px] uppercase">LeetCode Solved</div>
            </div>
            <div className="p-4 border border-white/5 bg-white/2 rounded-md">
              <div className="text-cyan-500 font-mono text-2xl font-bold">A+</div>
              <div className="text-gray-600 font-mono text-[10px] uppercase">Security Clearance</div>
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          {skills.map((skill) => (
            <SkillBar key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
