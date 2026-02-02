import { useState } from 'react';
import { Link, MessageCircle, Facebook, Twitter } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';

interface ShareModalProps {
  postId?: string;
  reelId?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ShareModal({ postId, reelId, isOpen, onClose }: ShareModalProps) {
  const { users, currentUser, chats, createChat, sendMessage } = useStore();
  const [showSendTo, setShowSendTo] = useState(false);

  const handleCopyLink = () => {
    const url = postId 
      ? `${window.location.origin}/post/${postId}`
      : `${window.location.origin}/reel/${reelId}`;
    navigator.clipboard.writeText(url);
    toast.success('Link copied to clipboard!');
    onClose();
  };

  const handleShareToChat = (userId: string) => {
    // Find or create chat
    let chat = chats.find(c => 
      c.type === 'direct' && c.participants.some(p => p.id === userId)
    );

    if (!chat) {
      chat = createChat([userId]);
    }

    const content = postId 
      ? `Check out this post: ${window.location.origin}/post/${postId}`
      : `Check out this reel: ${window.location.origin}/reel/${reelId}`;

    sendMessage(chat.id, content);
    toast.success('Shared successfully!');
    onClose();
  };

  const shareOptions = [
    { icon: Link, label: 'Copy Link', action: handleCopyLink, color: 'bg-gray-500/20 text-gray-400' },
    { icon: MessageCircle, label: 'Send to...', action: () => setShowSendTo(true), color: 'bg-[#b14aed]/20 text-[#b14aed]' },
    { icon: Facebook, label: 'Facebook', action: () => toast.info('Facebook sharing coming soon!'), color: 'bg-blue-500/20 text-blue-500' },
    { icon: Twitter, label: 'Twitter', action: () => toast.info('Twitter sharing coming soon!'), color: 'bg-sky-500/20 text-sky-500' },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-white/10 text-white max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Share</DialogTitle>
        </DialogHeader>

        {!showSendTo ? (
          <div className="grid grid-cols-4 gap-4 py-4">
            {shareOptions.map((option) => (
              <button
                key={option.label}
                className="flex flex-col items-center gap-2"
                onClick={option.action}
              >
                <div className={`w-14 h-14 rounded-full ${option.color} flex items-center justify-center`}>
                  <option.icon className="w-6 h-6" />
                </div>
                <span className="text-xs text-white/70">{option.label}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="py-4">
            <button
              className="flex items-center gap-2 text-white/60 mb-4"
              onClick={() => setShowSendTo(false)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {users
                .filter(u => u.id !== currentUser?.id)
                .map((user) => (
                  <button
                    key={user.id}
                    className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                    onClick={() => handleShareToChat(user.id)}
                  >
                    <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full" />
                    <div className="text-left">
                      <p className="font-medium text-white">{user.username}</p>
                      <p className="text-sm text-white/50">{user.isOnline ? 'Online' : 'Offline'}</p>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
