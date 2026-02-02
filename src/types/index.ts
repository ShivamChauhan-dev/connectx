export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  followers: string[];
  following: string[];
  postsCount: number;
  isOnline: boolean;
  lastSeen: Date;
  createdAt: Date;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  images: string[];
  videos: string[];
  likes: string[];
  comments: Comment[];
  shares: number;
  createdAt: Date;
  isLiked?: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  user: User;
  content: string;
  likes: string[];
  replies: Comment[];
  createdAt: Date;
}

export interface Story {
  id: string;
  userId: string;
  user: User;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  caption?: string;
  viewers: string[];
  createdAt: Date;
  expiresAt: Date;
}

export interface Reel {
  id: string;
  userId: string;
  user: User;
  videoUrl: string;
  thumbnail: string;
  caption: string;
  likes: string[];
  comments: Comment[];
  shares: number;
  views: number;
  createdAt: Date;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  sender: User;
  content: string;
  type: 'text' | 'image' | 'video' | 'document' | 'location' | 'payment';
  mediaUrl?: string;
  fileName?: string;
  fileSize?: number;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  payment?: {
    amount: number;
    currency: string;
    status: 'pending' | 'completed' | 'failed';
    transactionId?: string;
  };
  replyTo?: Message;
  isRead: boolean;
  readBy: string[];
  createdAt: Date;
}

export interface Chat {
  id: string;
  type: 'direct' | 'group';
  name?: string;
  avatar?: string;
  participants: User[];
  messages: Message[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'follow' | 'message' | 'mention' | 'payment' | 'share' | 'trending' | 'reel' | 'post';
  title: string;
  message?: string;
  body: string;
  user?: User;
  preview?: string;
  data?: any;
  isRead: boolean;
  read?: boolean;
  createdAt: Date;
}

export interface Payment {
  id: string;
  senderId: string;
  receiverId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  message?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  posts: Post[];
  stories: Story[];
  reels: Reel[];
  chats: Chat[];
  notifications: Notification[];
  currentChat: Chat | null;
  isSidebarOpen: boolean;
  activeTab: 'feed' | 'reels' | 'chat' | 'profile' | 'explore' | 'register' | 'settings' | 'notifications' | 'help';
}
