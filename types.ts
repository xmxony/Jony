
export interface User {
  id: string;
  username: string;
  email: string;
  status: 'online' | 'offline' | 'busy';
  avatar: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: Date;
  isAi?: boolean;
  toUserId?: string; // If undefined, it's a global message
}

export type AuthMode = 'login' | 'register';
export type AppView = 'auth' | 'chat';
