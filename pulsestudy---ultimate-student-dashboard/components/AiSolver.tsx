
import React, { useState, useRef, useEffect } from 'react';
import { getAIResponse } from '../services/geminiService';

interface Message {
  text: string;
  from: 'user' | 'ai';
}

const AiSolver: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    const userMessage: Message = { text: trimmedInput, from: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const aiResponseText = await getAIResponse(trimmedInput);
    const aiMessage: Message = { text: aiResponseText, from: 'ai' };
    
    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <section id="ai-solver" className="bg-white/5 border border-white/10 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/10 mt-6">
      <h3 className="font-semibold text-lg mb-4 text-white">🤖 AI Doubt Solver</h3>
      <div ref={chatBoxRef} className="h-60 overflow-y-auto space-y-4 p-4 bg-black/30 rounded-xl text-sm scroll-smooth">
        {messages.length === 0 && (
            <div className="flex justify-center items-center h-full text-slate-500">Ask me anything about your studies!</div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-3 rounded-xl max-w-[80%] ${msg.from === 'user' ? 'bg-violet-500/30 text-slate-100 rounded-br-none' : 'bg-cyan-500/20 text-slate-200 rounded-bl-none'}`}>
              <p style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                 <div className="p-3 rounded-xl max-w-[80%] bg-cyan-500/20 text-slate-200 rounded-bl-none">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                    </div>
                </div>
            </div>
        )}
      </div>
      <div className="mt-4 flex gap-2">
        <input
          id="doubtInput"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your doubt..."
          disabled={isLoading}
          className="flex-1 p-3 rounded-md bg-transparent border border-white/20 focus:ring-2 focus:ring-violet-500 focus:outline-none transition disabled:opacity-50"
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="px-5 py-2 rounded-md bg-gradient-to-r from-cyan-500 to-violet-500 text-slate-900 font-semibold transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
          {isLoading ? 'Thinking...' : 'Ask'}
        </button>
      </div>
    </section>
  );
};

export default AiSolver;
