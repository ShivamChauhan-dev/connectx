import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { ChatList } from '@/components/chat/ChatList';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { Button } from '@/components/ui/button';
import { MessageSquare, Plus } from 'lucide-react';
import { gsap } from 'gsap';
import type { Chat } from '@/types';

export function Chat() {
  const { chats, currentChat, setCurrentChat, users, currentUser, createChat } = useStore();
  const [showNewChat, setShowNewChat] = useState(false);

  useEffect(() => {
    // Entrance animation
    gsap.from('.chat-container', {
      opacity: 0,
      duration: 0.4,
      ease: 'expo.out',
    });
  }, []);

  const handleSelectChat = (chat: Chat) => {
    setCurrentChat(chat);
  };

  const handleCreateChat = (userId: string) => {
    // Check if chat already exists
    const existingChat = chats.find(c => 
      c.type === 'direct' && c.participants.some(p => p.id === userId)
    );

    if (existingChat) {
      setCurrentChat(existingChat);
    } else {
      const newChat = createChat([userId]);
      setCurrentChat(newChat);
    }
    setShowNewChat(false);
  };

  return (
    <div className="chat-container h-[calc(100vh-64px)] flex">
      {/* Chat List - Hidden on mobile when chat is selected */}
      <div className={`${currentChat ? 'hidden lg:block' : 'block'} w-full lg:w-80 h-full`}>
        <ChatList 
          onSelectChat={handleSelectChat}
          selectedChatId={currentChat?.id}
        />
      </div>

      {/* Chat Window */}
      <div className={`${currentChat ? 'block' : 'hidden lg:block'} flex-1 h-full`}>
        {currentChat ? (
          <ChatWindow chat={currentChat} />
        ) : (
          <div className="h-full flex flex-col items-center justify-center bg-[#0a0a0a] border-l border-white/5">
            <div className="w-20 h-20 bg-[#b14aed]/20 rounded-full flex items-center justify-center mb-6">
              <MessageSquare className="w-10 h-10 text-[#b14aed]" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Your Messages</h3>
            <p className="text-white/50 text-center max-w-sm mb-6">
              Select a conversation or start a new chat to begin messaging
            </p>
            <Button
              className="bg-[#b14aed] hover:bg-[#7b2cbf] text-white"
              onClick={() => setShowNewChat(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              New Chat
            </Button>
          </div>
        )}
      </div>

      {/* New Chat Modal */}
      {showNewChat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-[#1a1a1a] rounded-xl border border-white/10 w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">New Chat</h3>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10"
                onClick={() => setShowNewChat(false)}
              >
                ×
              </Button>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {users
                .filter(u => u.id !== currentUser?.id)
                .map(user => (
                  <div
                    key={user.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors"
                    onClick={() => handleCreateChat(user.id)}
                  >
                    <div className="relative">
                      <img
                        src={user.avatar}
                        alt={user.username}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      {user.isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1a1a1a]" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-white">{user.username}</p>
                      <p className="text-xs text-white/50">
                        {user.isOnline ? 'Online' : 'Offline'}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
