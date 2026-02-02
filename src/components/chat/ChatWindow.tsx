import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Phone, 
  Video, 
  MoreVertical, 
  Send, 
  Paperclip, 
  Image, 
  FileVideo, 
  FileText, 
  MapPin, 
  DollarSign,
  Smile,
  CornerDownLeft,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { gsap } from 'gsap';
import type { Chat, Message } from '@/types';

interface ChatWindowProps {
  chat: Chat;
}

export function ChatWindow({ chat }: ChatWindowProps) {
  const { 
    currentUser, 
    sendMessage, 
    replyToMessage, 
    markMessageAsRead,
    setCurrentChat 
  } = useStore();
  
  const [messageText, setMessageText] = useState('');
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const otherUser = chat.participants.find(p => p.id !== currentUser?.id);

  useEffect(() => {
    // Scroll to bottom on new messages
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat.messages]);

  useEffect(() => {
    // Mark unread messages as read
    chat.messages.forEach(message => {
      if (!message.isRead && message.senderId !== currentUser?.id) {
        markMessageAsRead(chat.id, message.id);
      }
    });
  }, [chat.messages, chat.id, currentUser?.id, markMessageAsRead]);

  const handleSend = () => {
    if (!messageText.trim()) return;

    if (replyingTo) {
      replyToMessage(chat.id, replyingTo.id, messageText);
      setReplyingTo(null);
    } else {
      sendMessage(chat.id, messageText);
    }
    setMessageText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = (type: 'image' | 'video' | 'document') => {
    const input = document.createElement('input');
    input.type = 'file';
    
    switch (type) {
      case 'image':
        input.accept = 'image/*';
        break;
      case 'video':
        input.accept = 'video/*';
        break;
      case 'document':
        input.accept = '.pdf,.doc,.docx,.txt';
        break;
    }

    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        sendMessage(chat.id, file.name, type, { 
          mediaUrl: url, 
          fileName: file.name,
          fileSize: file.size 
        });
      }
    };

    input.click();
    setShowAttachMenu(false);
  };

  const handleLocationShare = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        sendMessage(chat.id, 'Shared a location', 'location', {
          location: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }
        });
      });
    }
    setShowAttachMenu(false);
  };

  const handlePayment = () => {
    const event = new CustomEvent('openPaymentModal', { detail: { receiverId: otherUser?.id } });
    window.dispatchEvent(event);
    setShowAttachMenu(false);
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const messageDate = new Date(date);
    
    if (messageDate.toDateString() === today.toDateString()) {
      return 'Today';
    }
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (messageDate.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    
    return messageDate.toLocaleDateString([], { month: 'long', day: 'numeric' });
  };

  const shouldShowDate = (index: number) => {
    if (index === 0) return true;
    const current = new Date(chat.messages[index].createdAt);
    const previous = new Date(chat.messages[index - 1].createdAt);
    return current.toDateString() !== previous.toDateString();
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a]">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white hover:bg-white/10"
            onClick={() => setCurrentChat(null)}
          >
            <X className="w-5 h-5" />
          </Button>
          <div className="relative">
            <Avatar className="w-10 h-10">
              <AvatarImage src={otherUser?.avatar} />
              <AvatarFallback className="bg-[#b14aed] text-white">
                {otherUser?.username[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {otherUser?.isOnline && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0a0a]" />
            )}
          </div>
          <div>
            <p className="font-medium text-white">{otherUser?.username}</p>
            <p className="text-xs text-white/50">
              {otherUser?.isOnline ? 'Online' : `Last seen ${new Date(otherUser?.lastSeen || '').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
            <Phone className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
            <Video className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {chat.messages.length === 0 ? (
            <div className="text-center py-8 text-white/50">
              <p>No messages yet</p>
              <p className="text-sm">Send a message to start the conversation</p>
            </div>
          ) : (
            chat.messages.map((message, index) => (
              <div key={message.id}>
                {shouldShowDate(index) && (
                  <div className="flex justify-center my-4">
                    <span className="text-xs text-white/40 bg-white/5 px-3 py-1 rounded-full">
                      {formatDate(message.createdAt)}
                    </span>
                  </div>
                )}
                <MessageBubble
                  message={message}
                  isOwn={message.senderId === currentUser?.id}
                />
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Reply Preview */}
      {replyingTo && (
        <div className="px-4 py-2 bg-white/5 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-white/60">
            <CornerDownLeft className="w-4 h-4" />
            <span>Replying to {replyingTo.sender.username}</span>
            <span className="truncate max-w-[200px]">: {replyingTo.content}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-white/60 hover:text-white"
            onClick={() => setReplyingTo(null)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-2">
          <Popover open={showAttachMenu} onOpenChange={setShowAttachMenu}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/10">
                <Paperclip className="w-5 h-5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-2 bg-[#1a1a1a] border-white/10">
              <div className="space-y-1">
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-white hover:bg-white/10"
                  onClick={() => handleFileSelect('image')}
                >
                  <Image className="w-4 h-4" />
                  Photo
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-white hover:bg-white/10"
                  onClick={() => handleFileSelect('video')}
                >
                  <FileVideo className="w-4 h-4" />
                  Video
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-white hover:bg-white/10"
                  onClick={() => handleFileSelect('document')}
                >
                  <FileText className="w-4 h-4" />
                  Document
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-white hover:bg-white/10"
                  onClick={handleLocationShare}
                >
                  <MapPin className="w-4 h-4" />
                  Location
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-white hover:bg-white/10"
                  onClick={handlePayment}
                >
                  <DollarSign className="w-4 h-4" />
                  Send Money
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          <Input
            ref={inputRef}
            type="text"
            placeholder="Type a message..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-white/40"
          />

          <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/10">
            <Smile className="w-5 h-5" />
          </Button>

          <Button
            className="bg-[#b14aed] hover:bg-[#7b2cbf] text-white"
            onClick={handleSend}
            disabled={!messageText.trim()}
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bubbleRef.current) {
      gsap.from(bubbleRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 0.2,
        ease: 'back.out(1.7)',
      });
    }
  }, []);

  const renderContent = () => {
    switch (message.type) {
      case 'image':
        return (
          <div className="space-y-2">
            <img 
              src={message.mediaUrl} 
              alt="Shared image" 
              className="max-w-[250px] rounded-lg"
            />
            {message.content !== message.fileName && (
              <p className="text-sm">{message.content}</p>
            )}
          </div>
        );
      
      case 'video':
        return (
          <div className="space-y-2">
            <video 
              src={message.mediaUrl} 
              controls 
              className="max-w-[250px] rounded-lg"
            />
            {message.content !== message.fileName && (
              <p className="text-sm">{message.content}</p>
            )}
          </div>
        );
      
      case 'document':
        return (
          <a 
            href={message.mediaUrl} 
            download={message.fileName}
            className="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
          >
            <FileText className="w-8 h-8" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{message.fileName}</p>
              <p className="text-xs text-white/60">
                {message.fileSize ? `${(message.fileSize / 1024).toFixed(1)} KB` : 'Document'}
              </p>
            </div>
          </a>
        );
      
      case 'location':
        return (
          <div className="space-y-2">
            <div className="w-[250px] h-[150px] bg-[#2a2a2a] rounded-lg flex items-center justify-center">
              <MapPin className="w-8 h-8 text-[#b14aed]" />
            </div>
            <p className="text-sm">{message.content}</p>
            {message.location?.address && (
              <p className="text-xs text-white/60">{message.location.address}</p>
            )}
          </div>
        );
      
      case 'payment':
        return (
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium">${message.payment?.amount}</p>
              <p className="text-xs text-white/60">
                {message.payment?.status === 'completed' ? 'Payment sent' : 'Payment pending'}
              </p>
            </div>
          </div>
        );
      
      default:
        return <p className="text-sm">{message.content}</p>;
    }
  };

  return (
    <div
      ref={bubbleRef}
      className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`max-w-[70%] ${isOwn ? 'message-bubble-sent' : 'message-bubble-received'} p-3`}>
        {/* Reply Preview */}
        {message.replyTo && (
          <div className="mb-2 p-2 bg-black/20 rounded-lg border-l-2 border-[#b14aed]">
            <p className="text-xs text-white/60">{message.replyTo.sender.username}</p>
            <p className="text-xs text-white/80 truncate">{message.replyTo.content}</p>
          </div>
        )}
        
        {renderContent()}
        
        <div className={`flex items-center gap-2 mt-1 ${isOwn ? 'justify-end' : 'justify-start'}`}>
          <span className="text-xs text-white/50">
            {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          {isOwn && (
            <span className="text-xs text-white/50">
              {message.isRead ? '✓✓' : '✓'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
