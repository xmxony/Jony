
import React from 'react';
import { Message } from '../types';

interface MessageListProps {
  messages: Message[];
  currentUserId: string;
}

const MessageList: React.FC<MessageListProps> = ({ messages, currentUserId }) => {
  return (
    <div className="space-y-6">
      {messages.map((msg) => {
        const isMe = msg.senderId === currentUserId;
        const isSystem = msg.senderId === 'system';
        
        if (isSystem) {
          return (
            <div key={msg.id} className="flex justify-center">
              <span className="px-4 py-1 text-[11px] font-bold text-slate-500 bg-slate-900/50 rounded-full border border-slate-800 uppercase tracking-tighter">
                {msg.text}
              </span>
            </div>
          );
        }

        return (
          <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] ${isMe ? 'flex-row-reverse' : 'flex-row'} items-end group`}>
              {!isMe && (
                <div className="flex-shrink-0 mb-1 ml-0 mr-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-400">
                    {msg.senderName ? msg.senderName.slice(0, 2).toUpperCase() : 'U'}
                  </div>
                </div>
              )}
              
              <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <div 
                  className={`px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed ${
                    isMe 
                      ? 'bg-indigo-600 text-white rounded-br-none shadow-indigo-500/10' 
                      : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-slate-600 mt-1.5 mx-1 font-bold">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MessageList;
