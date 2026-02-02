import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Post, Story, Reel, Chat, Message, Notification, Payment } from '@/types';

interface StoreState {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;
  users: User[];
  
  // Content
  posts: Post[];
  stories: Story[];
  reels: Reel[];
  
  // Chat
  chats: Chat[];
  currentChat: Chat | null;
  
  // Notifications
  notifications: Notification[];
  
  // UI State
  isSidebarOpen: boolean;
  activeTab: 'feed' | 'reels' | 'chat' | 'profile' | 'explore' | 'register' | 'settings' | 'notifications' | 'help';
  
  // Actions
  setCurrentUser: (user: User | null) => void;
  login: (email: string, password: string) => boolean;
  register: (username: string, email: string, password: string) => boolean;
  logout: () => void;
  
  // User actions
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  updateProfile: (updates: Partial<User>) => void;
  
  // Post actions
  createPost: (content: string, images: string[], videos: string[]) => void;
  likePost: (postId: string) => void;
  unlikePost: (postId: string) => void;
  commentOnPost: (postId: string, content: string) => void;
  sharePost: (postId: string) => void;
  deletePost: (postId: string) => void;
  
  // Story actions
  createStory: (mediaUrl: string, mediaType: 'image' | 'video', caption?: string) => void;
  viewStory: (storyId: string) => void;
  deleteStory: (storyId: string) => void;
  
  // Reel actions
  createReel: (videoUrl: string, thumbnail: string, caption: string) => void;
  likeReel: (reelId: string) => void;
  unlikeReel: (reelId: string) => void;
  commentOnReel: (reelId: string, content: string) => void;
  shareReel: (reelId: string) => void;
  viewReel: (reelId: string) => void;
  deleteReel: (reelId: string) => void;
  
  // Chat actions
  setCurrentChat: (chat: Chat | null) => void;
  createChat: (participantIds: string[], type?: 'direct' | 'group', name?: string) => Chat;
  sendMessage: (chatId: string, content: string, type?: Message['type'], metadata?: any) => void;
  replyToMessage: (chatId: string, messageId: string, content: string) => void;
  deleteMessage: (chatId: string, messageId: string) => void;
  markMessageAsRead: (chatId: string, messageId: string) => void;
  
  // Payment actions
  sendPayment: (receiverId: string, amount: number, message?: string) => Payment | null;
  
  // Notification actions
  markNotificationAsRead: (notificationId: string) => void;
  markAllNotificationsAsRead: () => void;
  clearNotification: (notificationId: string) => void;
  clearNotifications: () => void;
  
  // UI actions
  setSidebarOpen: (isOpen: boolean) => void;
  setActiveTab: (tab: StoreState['activeTab']) => void;
}

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 15);

// Mock users data
const mockUsers: User[] = [
  {
    id: '1',
    username: 'sarah_chen',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bio: 'Digital creator | Travel enthusiast 📸✈️',
    followers: ['2', '3', '4', '5'],
    following: ['2', '3'],
    postsCount: 156,
    isOnline: true,
    lastSeen: new Date(),
    createdAt: new Date('2023-01-15'),
  },
  {
    id: '2',
    username: 'marcus_j',
    email: 'marcus@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bio: 'Tech lover | Music producer 🎧',
    followers: ['1', '3', '4'],
    following: ['1', '3', '5'],
    postsCount: 89,
    isOnline: true,
    lastSeen: new Date(),
    createdAt: new Date('2023-02-20'),
  },
  {
    id: '3',
    username: 'emma_williams',
    email: 'emma@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    bio: 'Fashion blogger | Coffee addict ☕',
    followers: ['1', '2', '5'],
    following: ['1', '2', '4'],
    postsCount: 234,
    isOnline: false,
    lastSeen: new Date(Date.now() - 3600000),
    createdAt: new Date('2023-03-10'),
  },
  {
    id: '4',
    username: 'david_park',
    email: 'david@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bio: 'Photographer | Nature lover 🌿📷',
    followers: ['1', '2', '3', '5'],
    following: ['1', '3'],
    postsCount: 178,
    isOnline: true,
    lastSeen: new Date(),
    createdAt: new Date('2023-04-05'),
  },
  {
    id: '5',
    username: 'lisa_anderson',
    email: 'lisa@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    bio: 'Foodie | Chef in training 👩‍🍳',
    followers: ['1', '2', '3'],
    following: ['1', '4'],
    postsCount: 312,
    isOnline: false,
    lastSeen: new Date(Date.now() - 7200000),
    createdAt: new Date('2023-05-12'),
  },
];

// Mock posts data
const mockPosts: Post[] = [
  {
    id: '1',
    userId: '1',
    user: mockUsers[0],
    content: 'Just arrived in Tokyo! The city is absolutely amazing 🗼✨ #travel #tokyo #japan',
    images: ['https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop'],
    videos: [],
    likes: ['2', '3', '4', '5'],
    comments: [
      {
        id: 'c1',
        userId: '2',
        user: mockUsers[1],
        content: 'So jealous! Have an amazing time! 🎌',
        likes: ['1'],
        replies: [],
        createdAt: new Date(Date.now() - 3600000),
      },
    ],
    shares: 12,
    createdAt: new Date(Date.now() - 7200000),
  },
  {
    id: '2',
    userId: '2',
    user: mockUsers[1],
    content: 'New track dropping this Friday! Who\'s ready? 🎵🔥 #music #newrelease #producer',
    images: ['https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop'],
    videos: [],
    likes: ['1', '3', '4'],
    comments: [],
    shares: 8,
    createdAt: new Date(Date.now() - 10800000),
  },
  {
    id: '3',
    userId: '3',
    user: mockUsers[2],
    content: 'Summer collection is here! Which outfit is your favorite? 👗☀️ #fashion #summer #style',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&h=600&fit=crop',
    ],
    videos: [],
    likes: ['1', '2', '5'],
    comments: [
      {
        id: 'c2',
        userId: '1',
        user: mockUsers[0],
        content: 'Love the second one! 💕',
        likes: ['3'],
        replies: [],
        createdAt: new Date(Date.now() - 1800000),
      },
    ],
    shares: 23,
    createdAt: new Date(Date.now() - 14400000),
  },
  {
    id: '4',
    userId: '4',
    user: mockUsers[3],
    content: 'Caught this beautiful sunset today. Nature never fails to amaze me 🌅 #photography #sunset #nature',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop'],
    videos: [],
    likes: ['1', '2', '3', '5'],
    comments: [],
    shares: 15,
    createdAt: new Date(Date.now() - 18000000),
  },
  {
    id: '5',
    userId: '5',
    user: mockUsers[4],
    content: 'Homemade pasta with fresh basil and tomatoes! Recipe in comments 🍝👩‍🍳 #food #cooking #pasta',
    images: ['https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop'],
    videos: [],
    likes: ['1', '2', '3', '4'],
    comments: [
      {
        id: 'c3',
        userId: '4',
        user: mockUsers[3],
        content: 'This looks delicious! 😋',
        likes: ['5'],
        replies: [],
        createdAt: new Date(Date.now() - 900000),
      },
    ],
    shares: 31,
    createdAt: new Date(Date.now() - 21600000),
  },
];

// Mock stories data
const mockStories: Story[] = [
  {
    id: 's1',
    userId: '1',
    user: mockUsers[0],
    mediaUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=700&fit=crop',
    mediaType: 'image',
    caption: 'Tokyo nights 🌃',
    viewers: ['2', '3'],
    createdAt: new Date(Date.now() - 3600000),
    expiresAt: new Date(Date.now() + 82800000),
  },
  {
    id: 's2',
    userId: '2',
    user: mockUsers[1],
    mediaUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=700&fit=crop',
    mediaType: 'image',
    caption: 'Studio vibes 🎧',
    viewers: ['1', '4'],
    createdAt: new Date(Date.now() - 7200000),
    expiresAt: new Date(Date.now() + 79200000),
  },
  {
    id: 's3',
    userId: '3',
    user: mockUsers[2],
    mediaUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=700&fit=crop',
    mediaType: 'image',
    caption: 'New outfit! 👗',
    viewers: ['1', '2', '5'],
    createdAt: new Date(Date.now() - 10800000),
    expiresAt: new Date(Date.now() + 75600000),
  },
  {
    id: 's4',
    userId: '4',
    user: mockUsers[3],
    mediaUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=700&fit=crop',
    mediaType: 'image',
    caption: 'Golden hour 🌅',
    viewers: ['1', '3'],
    createdAt: new Date(Date.now() - 14400000),
    expiresAt: new Date(Date.now() + 72000000),
  },
];

// Mock reels data
const mockReels: Reel[] = [
  {
    id: 'r1',
    userId: '1',
    user: mockUsers[0],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-traffic-at-night-11-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=700&fit=crop',
    caption: 'Tokyo nightlife hits different ✨ #tokyo #nightlife #travel',
    likes: ['2', '3', '4', '5'],
    comments: [],
    shares: 45,
    views: 12500,
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    id: 'r2',
    userId: '2',
    user: mockUsers[1],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dj-playing-at-a-nightclub-5327-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=700&fit=crop',
    caption: 'Behind the decks 🎧 #dj #music #nightlife',
    likes: ['1', '3', '4'],
    comments: [],
    shares: 32,
    views: 8900,
    createdAt: new Date(Date.now() - 172800000),
  },
  {
    id: 'r3',
    userId: '5',
    user: mockUsers[4],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-woman-cooking-a-salad-42417-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=700&fit=crop',
    caption: 'Fresh pasta tutorial! 🍝 #cooking #pasta #recipe',
    likes: ['1', '2', '3', '4'],
    comments: [],
    shares: 67,
    views: 23100,
    createdAt: new Date(Date.now() - 259200000),
  },
];

// Mock chats data
const mockChats: Chat[] = [
  {
    id: 'chat1',
    type: 'direct',
    participants: [mockUsers[0], mockUsers[1]],
    messages: [
      {
        id: 'm1',
        chatId: 'chat1',
        senderId: '2',
        sender: mockUsers[1],
        content: 'Hey Sarah! How\'s Tokyo?',
        type: 'text',
        isRead: true,
        readBy: ['1'],
        createdAt: new Date(Date.now() - 3600000),
      },
      {
        id: 'm2',
        chatId: 'chat1',
        senderId: '1',
        sender: mockUsers[0],
        content: 'It\'s absolutely incredible! The food is amazing 🍜',
        type: 'text',
        isRead: true,
        readBy: ['2'],
        createdAt: new Date(Date.now() - 3500000),
      },
      {
        id: 'm3',
        chatId: 'chat1',
        senderId: '2',
        sender: mockUsers[1],
        content: 'Can\'t wait to see more photos!',
        type: 'text',
        isRead: false,
        readBy: [],
        createdAt: new Date(Date.now() - 3400000),
      },
    ],
    unreadCount: 1,
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 3400000),
  },
  {
    id: 'chat2',
    type: 'direct',
    participants: [mockUsers[0], mockUsers[3]],
    messages: [
      {
        id: 'm4',
        chatId: 'chat2',
        senderId: '4',
        sender: mockUsers[3],
        content: 'Love your Tokyo photos! 📸',
        type: 'text',
        isRead: true,
        readBy: ['1'],
        createdAt: new Date(Date.now() - 7200000),
      },
      {
        id: 'm5',
        chatId: 'chat2',
        senderId: '1',
        sender: mockUsers[0],
        content: 'Thanks David! Your sunset shot was stunning too!',
        type: 'text',
        isRead: true,
        readBy: ['4'],
        createdAt: new Date(Date.now() - 7000000),
      },
    ],
    unreadCount: 0,
    createdAt: new Date(Date.now() - 172800000),
    updatedAt: new Date(Date.now() - 7000000),
  },
  {
    id: 'chat3',
    type: 'direct',
    participants: [mockUsers[0], mockUsers[4]],
    messages: [
      {
        id: 'm6',
        chatId: 'chat3',
        senderId: '5',
        sender: mockUsers[4],
        content: 'That pasta recipe you asked for!',
        type: 'text',
        isRead: true,
        readBy: ['1'],
        createdAt: new Date(Date.now() - 10800000),
      },
      {
        id: 'm7',
        chatId: 'chat3',
        senderId: '5',
        sender: mockUsers[4],
        content: 'https://example.com/recipe',
        type: 'text',
        isRead: true,
        readBy: ['1'],
        createdAt: new Date(Date.now() - 10700000),
      },
    ],
    unreadCount: 0,
    createdAt: new Date(Date.now() - 259200000),
    updatedAt: new Date(Date.now() - 10700000),
  },
];

// Mock notifications
const mockNotifications: Notification[] = [
  {
    id: 'n1',
    userId: '1',
    type: 'like',
    title: 'New Like',
    message: 'liked your post',
    body: 'Marcus liked your post',
    user: mockUsers[1],
    data: { postId: '1' },
    isRead: false,
    read: false,
    createdAt: new Date(Date.now() - 1800000),
  },
  {
    id: 'n2',
    userId: '1',
    type: 'follow',
    title: 'New Follower',
    message: 'started following you',
    body: 'Emma started following you',
    user: mockUsers[2],
    data: { userId: '3' },
    isRead: false,
    read: false,
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: 'n3',
    userId: '1',
    type: 'comment',
    title: 'New Comment',
    message: 'commented on your photo',
    body: 'David commented on your photo',
    user: mockUsers[3],
    preview: 'Love this shot! Amazing composition 📸',
    data: { postId: '1', commentId: 'c1' },
    isRead: true,
    read: true,
    createdAt: new Date(Date.now() - 7200000),
  },
  {
    id: 'n4',
    userId: '1',
    type: 'mention',
    title: 'New Mention',
    message: 'mentioned you in a comment',
    body: 'Lisa mentioned you in a comment',
    user: mockUsers[4],
    preview: '@sarah_chen you have to try this recipe!',
    data: { postId: '2' },
    isRead: false,
    read: false,
    createdAt: new Date(Date.now() - 10800000),
  },
  {
    id: 'n5',
    userId: '1',
    type: 'share',
    title: 'Post Shared',
    message: 'shared your post',
    body: 'Marcus shared your post',
    user: mockUsers[1],
    data: { postId: '1' },
    isRead: true,
    read: true,
    createdAt: new Date(Date.now() - 14400000),
  },
];

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentUser: mockUsers[0], // Auto-login for demo
      isAuthenticated: true,
      users: mockUsers,
      posts: mockPosts,
      stories: mockStories,
      reels: mockReels,
      chats: mockChats,
      currentChat: null,
      notifications: mockNotifications,
      isSidebarOpen: false,
      activeTab: 'feed',

      // Auth actions
      setCurrentUser: (user) => set({ currentUser: user, isAuthenticated: !!user }),
      
      login: (email) => {
        const user = get().users.find(u => u.email === email);
        if (user) {
          set({ currentUser: user, isAuthenticated: true });
          return true;
        }
        return false;
      },
      
      register: (username, email) => {
        const existingUser = get().users.find(u => u.email === email);
        if (existingUser) return false;
        
        const newUser: User = {
          id: generateId(),
          username,
          email,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
          bio: '',
          followers: [],
          following: [],
          postsCount: 0,
          isOnline: true,
          lastSeen: new Date(),
          createdAt: new Date(),
        };
        
        set(state => ({ users: [...state.users, newUser] }));
        set({ currentUser: newUser, isAuthenticated: true });
        return true;
      },
      
      logout: () => set({ currentUser: null, isAuthenticated: false, currentChat: null }),

      // User actions
      followUser: (userId) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        set(state => ({
          users: state.users.map(u => {
            if (u.id === currentUser.id) {
              return { ...u, following: [...u.following, userId] };
            }
            if (u.id === userId) {
              return { ...u, followers: [...u.followers, currentUser.id] };
            }
            return u;
          }),
          currentUser: { ...currentUser, following: [...currentUser.following, userId] },
        }));
      },
      
      unfollowUser: (userId) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        set(state => ({
          users: state.users.map(u => {
            if (u.id === currentUser.id) {
              return { ...u, following: u.following.filter(id => id !== userId) };
            }
            if (u.id === userId) {
              return { ...u, followers: u.followers.filter(id => id !== currentUser.id) };
            }
            return u;
          }),
          currentUser: { ...currentUser, following: currentUser.following.filter(id => id !== userId) },
        }));
      },
      
      updateProfile: (updates) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        set(state => ({
          users: state.users.map(u => u.id === currentUser.id ? { ...u, ...updates } : u),
          currentUser: { ...currentUser, ...updates },
        }));
      },

      // Post actions
      createPost: (content, images, videos) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        const newPost: Post = {
          id: generateId(),
          userId: currentUser.id,
          user: currentUser,
          content,
          images,
          videos,
          likes: [],
          comments: [],
          shares: 0,
          createdAt: new Date(),
        };
        
        set(state => ({ posts: [newPost, ...state.posts] }));
      },
      
      likePost: (postId) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        set(state => ({
          posts: state.posts.map(p => 
            p.id === postId ? { ...p, likes: [...p.likes, currentUser.id] } : p
          ),
        }));
      },
      
      unlikePost: (postId) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        set(state => ({
          posts: state.posts.map(p => 
            p.id === postId ? { ...p, likes: p.likes.filter(id => id !== currentUser.id) } : p
          ),
        }));
      },
      
      commentOnPost: (postId, content) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        const newComment = {
          id: generateId(),
          userId: currentUser.id,
          user: currentUser,
          content,
          likes: [],
          replies: [],
          createdAt: new Date(),
        };
        
        set(state => ({
          posts: state.posts.map(p => 
            p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p
          ),
        }));
      },
      
      sharePost: (postId) => {
        set(state => ({
          posts: state.posts.map(p => 
            p.id === postId ? { ...p, shares: p.shares + 1 } : p
          ),
        }));
      },
      
      deletePost: (postId) => {
        set(state => ({
          posts: state.posts.filter(p => p.id !== postId),
        }));
      },

      // Story actions
      createStory: (mediaUrl, mediaType, caption) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        const newStory: Story = {
          id: generateId(),
          userId: currentUser.id,
          user: currentUser,
          mediaUrl,
          mediaType,
          caption,
          viewers: [],
          createdAt: new Date(),
          expiresAt: new Date(Date.now() + 86400000),
        };
        
        set(state => ({ stories: [newStory, ...state.stories] }));
      },
      
      viewStory: (storyId) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        set(state => ({
          stories: state.stories.map(s => 
            s.id === storyId && !s.viewers.includes(currentUser.id)
              ? { ...s, viewers: [...s.viewers, currentUser.id] }
              : s
          ),
        }));
      },
      
      deleteStory: (storyId) => {
        set(state => ({
          stories: state.stories.filter(s => s.id !== storyId),
        }));
      },

      // Reel actions
      createReel: (videoUrl, thumbnail, caption) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        const newReel: Reel = {
          id: generateId(),
          userId: currentUser.id,
          user: currentUser,
          videoUrl,
          thumbnail,
          caption,
          likes: [],
          comments: [],
          shares: 0,
          views: 0,
          createdAt: new Date(),
        };
        
        set(state => ({ reels: [newReel, ...state.reels] }));
      },
      
      likeReel: (reelId) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        set(state => ({
          reels: state.reels.map(r => 
            r.id === reelId ? { ...r, likes: [...r.likes, currentUser.id] } : r
          ),
        }));
      },
      
      unlikeReel: (reelId) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        set(state => ({
          reels: state.reels.map(r => 
            r.id === reelId ? { ...r, likes: r.likes.filter(id => id !== currentUser.id) } : r
          ),
        }));
      },
      
      commentOnReel: (reelId, content) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        const newComment = {
          id: generateId(),
          userId: currentUser.id,
          user: currentUser,
          content,
          likes: [],
          replies: [],
          createdAt: new Date(),
        };
        
        set(state => ({
          reels: state.reels.map(r => 
            r.id === reelId ? { ...r, comments: [...r.comments, newComment] } : r
          ),
        }));
      },
      
      shareReel: (reelId) => {
        set(state => ({
          reels: state.reels.map(r => 
            r.id === reelId ? { ...r, shares: r.shares + 1 } : r
          ),
        }));
      },
      
      viewReel: (reelId) => {
        set(state => ({
          reels: state.reels.map(r => 
            r.id === reelId ? { ...r, views: r.views + 1 } : r
          ),
        }));
      },
      
      deleteReel: (reelId) => {
        set(state => ({
          reels: state.reels.filter(r => r.id !== reelId),
        }));
      },

      // Chat actions
      setCurrentChat: (chat) => set({ currentChat: chat }),
      
      createChat: (participantIds, type = 'direct', name) => {
        const currentUser = get().currentUser;
        if (!currentUser) throw new Error('Not authenticated');
        
        const participants = [currentUser, ...get().users.filter(u => participantIds.includes(u.id))];
        
        const newChat: Chat = {
          id: generateId(),
          type,
          name,
          participants,
          messages: [],
          unreadCount: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        
        set(state => ({ chats: [...state.chats, newChat] }));
        return newChat;
      },
      
      sendMessage: (chatId, content, type = 'text', metadata) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        const newMessage: Message = {
          id: generateId(),
          chatId,
          senderId: currentUser.id,
          sender: currentUser,
          content,
          type,
          isRead: false,
          readBy: [],
          createdAt: new Date(),
          ...metadata,
        };
        
        set(state => ({
          chats: state.chats.map(c => 
            c.id === chatId 
              ? { 
                  ...c, 
                  messages: [...c.messages, newMessage],
                  lastMessage: newMessage,
                  updatedAt: new Date(),
                }
              : c
          ),
        }));
      },
      
      replyToMessage: (chatId, messageId, content) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        const chat = get().chats.find(c => c.id === chatId);
        const replyToMessage = chat?.messages.find(m => m.id === messageId);
        
        if (!replyToMessage) return;
        
        const newMessage: Message = {
          id: generateId(),
          chatId,
          senderId: currentUser.id,
          sender: currentUser,
          content,
          type: 'text',
          replyTo: replyToMessage,
          isRead: false,
          readBy: [],
          createdAt: new Date(),
        };
        
        set(state => ({
          chats: state.chats.map(c => 
            c.id === chatId 
              ? { 
                  ...c, 
                  messages: [...c.messages, newMessage],
                  lastMessage: newMessage,
                  updatedAt: new Date(),
                }
              : c
          ),
        }));
      },
      
      deleteMessage: (chatId, messageId) => {
        set(state => ({
          chats: state.chats.map(c => 
            c.id === chatId 
              ? { ...c, messages: c.messages.filter(m => m.id !== messageId) }
              : c
          ),
        }));
      },
      
      markMessageAsRead: (chatId, messageId) => {
        const currentUser = get().currentUser;
        if (!currentUser) return;
        
        set(state => ({
          chats: state.chats.map(c => 
            c.id === chatId 
              ? { 
                  ...c, 
                  messages: c.messages.map(m => 
                    m.id === messageId && !m.readBy.includes(currentUser.id)
                      ? { ...m, isRead: true, readBy: [...m.readBy, currentUser.id] }
                      : m
                  ),
                  unreadCount: Math.max(0, c.unreadCount - 1),
                }
              : c
          ),
        }));
      },

      // Payment actions
      sendPayment: (receiverId, amount, message) => {
        const currentUser = get().currentUser;
        if (!currentUser) return null;
        
        const payment: Payment = {
          id: generateId(),
          senderId: currentUser.id,
          receiverId,
          amount,
          currency: 'USD',
          status: 'completed',
          message,
          createdAt: new Date(),
          completedAt: new Date(),
        };
        
        // Find or create chat with receiver
        let chat = get().chats.find(c => 
          c.type === 'direct' && c.participants.some(p => p.id === receiverId)
        );
        
        if (!chat) {
          chat = get().createChat([receiverId]);
        }
        
        // Send payment message
        get().sendMessage(chat.id, message || `Sent $${amount}`, 'payment', {
          payment: {
            amount,
            currency: 'USD',
            status: 'completed',
            transactionId: payment.id,
          },
        });
        
        return payment;
      },

      // Notification actions
      markNotificationAsRead: (notificationId) => {
        set(state => ({
          notifications: state.notifications.map(n => 
            n.id === notificationId ? { ...n, isRead: true, read: true } : n
          ),
        }));
      },
      
      markAllNotificationsAsRead: () => {
        set(state => ({
          notifications: state.notifications.map(n => ({ ...n, isRead: true, read: true })),
        }));
      },
      
      clearNotification: (notificationId) => {
        set(state => ({
          notifications: state.notifications.filter(n => n.id !== notificationId),
        }));
      },
      
      clearNotifications: () => set({ notifications: [] }),

      // UI actions
      setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
      setActiveTab: (tab) => set({ activeTab: tab }),
    }),
    {
      name: 'connectx-storage',
      partialize: (state) => ({ 
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
