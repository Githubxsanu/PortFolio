
import React from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'CRYPTO_VAULT_ENGINE',
    description: 'A robust encryption system implementing AES-256-GCM for secure data storage with key rotation features.',
    tags: ['Java', 'Cryptography', 'Security'],
  },
  {
    id: '2',
    title: 'NETWORK_SCANNER_PRO',
    description: 'Automated vulnerability scanner identifying OWASP Top 10 vulnerabilities in real-time network traffic.',
    tags: ['Cybersecurity', 'Python', 'Networking'],
  },
  {
    id: '3',
    title: 'DSA_CORE_LIBRARY',
    description: 'Optimized implementations of complex graph algorithms and heap structures for high-performance computing.',
    tags: ['Java', 'DSA', 'Efficiency'],
  },
  {
    id: '4',
    title: 'BLOCK_CHAIN_AUTH',
    description: 'Decentralized identity management system using zero-knowledge proofs for user privacy.',
    tags: ['Cryptography', 'Web3', 'Blockchain'],
  }
];

const Projects: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
        <h2 className="text-4xl font-black italic tracking-tighter">
          PROJECT_REPOS<span className="text-cyan-500">.LOG</span>
        </h2>
        <div className="flex gap-2">
          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-ping" />
          <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Live Updates: Enabled</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div 
            key={project.id}
            className="group relative p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all overflow-hidden"
          >
            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-cyan-500/40 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-mono font-bold text-gray-200 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <span className="text-[10px] font-mono text-gray-600">ID_{project.id}</span>
            </div>
            
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 text-gray-400 font-mono">
                  {tag}
                </span>
              ))}
            </div>

            <button className="mt-8 text-xs font-mono text-cyan-500 flex items-center gap-2 group-hover:gap-4 transition-all">
              ACCESS_FILE <span className="text-lg">→</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
