import { useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { Search, Plus, MoreVertical } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { gsap } from 'gsap';
import type { Chat } from '@/types';

interface ChatListProps {
  onSelectChat: (chat: Chat) => void;
  selectedChatId?: string;
}

export function ChatList({ onSelectChat, selectedChatId }: ChatListProps) {
  const { chats, currentUser } = useStore();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.from('.chat-item', {
        x: -20,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'expo.out',
      });
    }, listRef);

    return () => ctx.revert();
  }, []);

  const getChatName = (chat: Chat) => {
    if (chat.type === 'group' && chat.name) return chat.name;
    const otherUser = chat.participants.find(p => p.id !== currentUser?.id);
    return otherUser?.username || 'Unknown';
  };

  const getChatAvatar = (chat: Chat) => {
    if (chat.avatar) return chat.avatar;
    const otherUser = chat.participants.find(p => p.id !== currentUser?.id);
    return otherUser?.avatar;
  };

  const getLastMessage = (chat: Chat) => {
    if (!chat.lastMessage) return 'No messages yet';
    const prefix = chat.lastMessage.senderId === currentUser?.id ? 'You: ' : '';
    return prefix + chat.lastMessage.content;
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const messageDate = new Date(date);
    const diff = now.getTime() - messageDate.getTime();
    const days = Math.floor(diff / 86400000);

    if (days === 0) {
      return messageDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return messageDate.toLocaleDateString([], { weekday: 'short' });
    } else {
      return messageDate.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const isOnline = (chat: Chat) => {
    const otherUser = chat.participants.find(p => p.id !== currentUser?.id);
    return otherUser?.isOnline || false;
  };

  return (
    <div ref={listRef} className="w-full h-full flex flex-col bg-[#0a0a0a] border-r border-white/5">
      {/* Header */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Messages</h2>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={() => {
                const event = new CustomEvent('openNewChat');
                window.dispatchEvent(event);
              }}
            >
              <Plus className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <Input
            type="text"
            placeholder="Search messages..."
            className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/40"
          />
        </div>
      </div>

      {/* Chat List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {chats.length === 0 ? (
            <div className="text-center py-8 text-white/50">
              <p>No conversations yet</p>
              <p className="text-sm">Start a new chat to begin messaging</p>
            </div>
          ) : (
            chats
              .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
              .map((chat) => (
                <div
                  key={chat.id}
                  className={`chat-item flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${
                    selectedChatId === chat.id 
                      ? 'bg-[#b14aed]/20' 
                      : 'hover:bg-white/5'
                  }`}
                  onClick={() => onSelectChat(chat)}
                >
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={getChatAvatar(chat)} />
                      <AvatarFallback className="bg-[#b14aed] text-white">
                        {getChatName(chat)[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    {isOnline(chat) && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0a0a]" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-white truncate">{getChatName(chat)}</p>
                      {chat.lastMessage && (
                        <span className="text-xs text-white/40">
                          {formatTime(chat.lastMessage.createdAt)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <p className={`text-sm truncate ${chat.unreadCount > 0 ? 'text-white' : 'text-white/50'}`}>
                        {getLastMessage(chat)}
                      </p>
                      {chat.unreadCount > 0 && (
                        <span className="ml-2 w-5 h-5 bg-[#b14aed] rounded-full text-xs flex items-center justify-center text-white font-medium">
                          {chat.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
