
import React, { useState } from 'react';

interface ChatInputProps {
  onSend: (text: string) => void;
  placeholder?: string;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, placeholder }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text.trim());
      setText('');
    }
  };

  return (
    <div className="p-4 md:p-6 bg-slate-950 border-t border-slate-800/50">
      <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto flex items-center gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder || "Type your message here..."}
            className="w-full pl-6 pr-12 py-3.5 bg-slate-900/50 border border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-200 placeholder-slate-600 shadow-xl"
          />
          <button
            type="button"
            className="absolute right-3 top-3 text-slate-600 hover:text-slate-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </button>
        </div>
        <button
          type="submit"
          disabled={!text.trim()}
          className={`h-12 w-12 flex items-center justify-center bg-indigo-600 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/20 ${
            text.trim() ? 'hover:bg-indigo-500 hover:scale-105 active:scale-95' : 'opacity-40 cursor-not-allowed'
          }`}
        >
          <svg className="w-5 h-5 rotate-90" fill="currentColor" viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </form>
    </div>
  );
};

export default ChatInput;
