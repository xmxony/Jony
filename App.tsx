
import React, { useState, useEffect, useCallback } from 'react';
import { User, Message, AppView } from './types';
import AuthForm from './components/AuthForm';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<AppView>('auth');
  const [messages, setMessages] = useState<Message[]>([]);

  // Load user session from local storage (simulated persistent login)
  useEffect(() => {
    const savedUser = localStorage.getItem('chat_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        setView('chat');
      } catch (e) {
        localStorage.removeItem('chat_user');
      }
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('chat_user', JSON.stringify(user));
    setView('chat');
    
    const welcomeMsg: Message = {
      id: `sys-${Date.now()}`,
      senderId: 'system',
      senderName: 'System',
      text: `${user.username} joined the connection.`,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, welcomeMsg]);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('chat_user');
    setView('auth');
  };

  const addMessage = useCallback((msg: Message) => {
    setMessages(prev => [...prev, msg]);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30">
      {view === 'auth' ? (
        <AuthForm onLogin={handleLogin} />
      ) : (
        currentUser && (
          <ChatInterface 
            currentUser={currentUser} 
            messages={messages} 
            onSendMessage={addMessage} 
            onLogout={handleLogout}
          />
        )
      )}
    </div>
  );
};

export default App;
