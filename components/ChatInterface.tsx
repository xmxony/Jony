
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { User, Message } from '../types';
import Sidebar from './Sidebar';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import { getAiResponse } from '../services/geminiService';

interface ChatInterfaceProps {
  currentUser: User;
  messages: Message[];
  onSendMessage: (msg: Message) => void;
  onLogout: () => void;
}

const MOCK_USERS: User[] = [
  { id: 'bot-1', username: 'Gemini AI', email: 'ai@gemini.com', status: 'online', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=gemini' },
  { id: 'user-2', username: 'Sarah Chen', email: 'sarah@test.com', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah' },
  { id: 'user-3', username: 'Mike Ross', email: 'mike@test.com', status: 'busy', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike' },
  { id: 'user-4', username: 'Alex Rivera', email: 'alex@test.com', status: 'offline', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex' },
  { id: 'user-5', username: 'Jordan Smith', email: 'jordan@test.com', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan' },
];

const ChatInterface: React.FC<ChatInterfaceProps> = ({ currentUser, messages, onSendMessage, onLogout }) => {
  const [recipientId, setRecipientId] = useState<string | null>(null); // null = Global
  const [onlineUsers] = useState<User[]>([currentUser, ...MOCK_USERS]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredMessages = useMemo(() => {
    if (!recipientId) {
      return messages.filter(m => !m.toUserId || m.senderId === 'system');
    } else {
      return messages.filter(m => 
        (m.senderId === currentUser.id && m.toUserId === recipientId) ||
        (m.senderId === recipientId && m.toUserId === currentUser.id)
      );
    }
  }, [messages, recipientId, currentUser.id]);

  const activeRecipient = useMemo(() => 
    onlineUsers.find(u => u.id === recipientId), 
  [recipientId, onlineUsers]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [filteredMessages, isTyping]);

  const handleSendMessage = async (text: string) => {
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.username,
      text,
      timestamp: new Date(),
      toUserId: recipientId || undefined
    };
    onSendMessage(userMsg);

    const isAiChat = recipientId === 'bot-1';
    const mentionedAi = text.toLowerCase().includes('gemini') || text.toLowerCase().includes('@gemini');

    if (isAiChat || (!recipientId && mentionedAi)) {
      setIsTyping(true);
      const history = filteredMessages.slice(-8).map(m => ({
        role: m.senderId === currentUser.id ? 'user' as const : 'model' as const,
        text: m.text
      }));

      const aiText = await getAiResponse(text, history);
      
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        senderId: 'bot-1',
        senderName: 'Gemini AI',
        text: aiText,
        timestamp: new Date(),
        isAi: true,
        toUserId: recipientId ? currentUser.id : undefined
      };
      
      setIsTyping(false);
      onSendMessage(aiMsg);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950">
      <Sidebar 
        currentUser={currentUser} 
        users={onlineUsers} 
        activeRecipientId={recipientId}
        onSelectRecipient={setRecipientId}
        onLogout={onLogout} 
      />

      <div className="flex flex-col flex-1 relative min-w-0">
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-900/40 backdrop-blur-md z-10">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-lg ${
              !recipientId ? 'bg-gradient-to-tr from-indigo-600 to-purple-600' : 'bg-slate-700'
            }`}>
              {activeRecipient ? (
                <img src={activeRecipient.avatar} className="w-full h-full rounded-xl" alt="" />
              ) : 'G'}
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">
                {activeRecipient ? activeRecipient.username : 'Global Connection'}
              </h1>
              <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">
                {activeRecipient ? activeRecipient.status : `${onlineUsers.length} Users`}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {recipientId && (
              <button 
                onClick={() => setRecipientId(null)}
                className="px-3 py-1.5 text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors border border-slate-700"
              >
                Back to Global
              </button>
            )}
             <button className="p-2 text-slate-400 hover:text-white transition-colors">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-4" ref={scrollRef}>
          <MessageList messages={filteredMessages} currentUserId={currentUser.id} />
          {isTyping && (
            <div className="flex items-center space-x-2 text-indigo-400/60 italic text-xs animate-pulse ml-4">
              <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
              <span>Gemini AI is responding...</span>
            </div>
          )}
        </div>

        <ChatInput 
          onSend={handleSendMessage} 
          placeholder={activeRecipient ? `Message ${activeRecipient.username}...` : undefined} 
        />
      </div>
    </div>
  );
};

export default ChatInterface;
