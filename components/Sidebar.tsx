
import React, { useState } from 'react';
import { User } from '../types';

interface SidebarProps {
  currentUser: User;
  users: User[];
  activeRecipientId: string | null;
  onSelectRecipient: (id: string | null) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentUser, users, activeRecipientId, onSelectRecipient, onLogout }) => {
  const [search, setSearch] = useState('');

  const filteredUsers = users.filter(u => 
    u.id !== currentUser.id && 
    (u.username.toLowerCase().includes(search.toLowerCase()) || 
     u.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <aside className="w-80 hidden lg:flex flex-col bg-slate-900 border-r border-slate-800">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-500/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tighter text-white uppercase italic">Infinite</span>
        </div>

        <div className="bg-slate-800/40 border border-slate-700/50 p-3 rounded-2xl flex items-center space-x-3 mb-6">
          <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-xl border border-slate-700" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">{currentUser.username}</p>
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Active Now</p>
          </div>
          <button onClick={onLogout} className="p-2 text-slate-500 hover:text-red-400 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          </button>
        </div>

        <div className="relative mb-6 group">
          <input 
            type="text" 
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-300 placeholder-slate-600"
          />
          <svg className="w-4 h-4 absolute left-3 top-3 text-slate-600 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>

        <nav className="space-y-1">
          <button 
            onClick={() => onSelectRecipient(null)}
            className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${
              activeRecipientId === null ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${activeRecipientId === null ? 'bg-indigo-500/30' : 'bg-slate-800'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
            </div>
            <div className="text-left">
              <p className="text-sm font-bold">Global Lobby</p>
              <p className="text-[10px] opacity-60">Community Chat</p>
            </div>
          </button>
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-6">
        <div>
          <h3 className="px-4 mb-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Direct Messages</h3>
          <div className="space-y-1">
            {filteredUsers.length > 0 ? (
              filteredUsers.map(user => (
                <button 
                  key={user.id} 
                  onClick={() => onSelectRecipient(user.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all text-left group ${
                    activeRecipientId === user.id ? 'bg-slate-800 border border-slate-700 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800/30'
                  }`}
                >
                  <div className="relative">
                    <img src={user.avatar} className="w-10 h-10 rounded-xl border border-slate-700 group-hover:border-slate-500 transition-colors" alt="" />
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 border-2 border-slate-900 rounded-full ${
                      user.status === 'online' ? 'bg-green-500' : user.status === 'busy' ? 'bg-yellow-500' : 'bg-slate-600'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{user.username}</p>
                    <p className="text-[10px] opacity-60 truncate capitalize">{user.status}</p>
                  </div>
                </button>
              ))
            ) : (
              <p className="px-4 text-[11px] text-slate-600 italic">No users found...</p>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
