
import React, { useState, useRef, useEffect } from 'react';
import { getChatResponse } from '../geminiService';
import { ChatMessage } from '../types';

const ChatTerminal: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "SYSTEM BOOT COMPLETE. I am Sudhanshu's Digital Twin. What data can I provide for you?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    const response = await getChatResponse(userMessage);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsTyping(false);
  };

  return (
    <div className="w-full bg-[#0a0a0a] border border-cyan-500/20 rounded-md shadow-2xl shadow-cyan-900/10 flex flex-col h-[500px]">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">bash — secure-shell</div>
        <div className="w-10" />
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4 font-mono text-sm custom-scrollbar"
      >
        {messages.map((msg, idx) => (
          <div key={idx} className={`${msg.role === 'user' ? 'text-cyan-400' : 'text-gray-300'}`}>
            <span className="opacity-50 mr-2">
              {msg.role === 'user' ? 'user@guest:~$ ' : '[twin@sudhanshu]: '}
            </span>
            {msg.content}
          </div>
        ))}
        {isTyping && (
          <div className="text-gray-500 animate-pulse">
            <span className="opacity-50 mr-2">[twin@sudhanshu]: </span>
            DECRYPTING_RESPONSE...
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-white/5 flex gap-2">
        <span className="text-cyan-500 font-mono text-sm self-center">❯</span>
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter command (e.g., /skills, /projects, hello)"
          className="flex-1 bg-transparent border-none outline-none text-cyan-100 font-mono text-sm placeholder:text-gray-700"
        />
        <button 
          type="submit" 
          disabled={isTyping}
          className="text-xs font-mono text-cyan-600 hover:text-cyan-400 transition-colors uppercase"
        >
          [SEND]
        </button>
      </form>
    </div>
  );
};

export default ChatTerminal;
