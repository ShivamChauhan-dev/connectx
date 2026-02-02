import { useState, useEffect, useCallback } from 'react';
import { useStore } from '@/store/useStore';
import { X, Heart, Send, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import type { Story } from '@/types';

interface StoryViewerProps {
  userId: string;
  stories: Story[];
  onClose: () => void;
}

export function StoryViewer({ userId, stories, onClose }: StoryViewerProps) {
  const { viewStory, users } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  const currentStory = stories[currentIndex];
  const storyUser = users.find(u => u.id === userId);

  const STORY_DURATION = 5000; // 5 seconds per story

  useEffect(() => {
    if (currentStory) {
      viewStory(currentStory.id);
    }
  }, [currentStory, viewStory]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + (100 / (STORY_DURATION / 100));
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPaused, currentIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setProgress(0);
      setIsLiked(false);
    } else {
      onClose();
    }
  }, [currentIndex, stories.length, onClose]);

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setProgress(0);
      setIsLiked(false);
    }
  }, [currentIndex]);

  const handleReply = () => {
    if (replyText.trim()) {
      // Send reply as message
      const event = new CustomEvent('sendStoryReply', { 
        detail: { userId, text: replyText, storyId: currentStory.id } 
      });
      window.dispatchEvent(event);
      setReplyText('');
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleTouchStart = () => setIsPaused(true);
  const handleTouchEnd = () => setIsPaused(false);

  if (!currentStory || !storyUser) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseUp={handleTouchEnd}
    >
      {/* Close Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 z-10 text-white hover:bg-white/10"
        onClick={onClose}
      >
        <X className="w-6 h-6" />
      </Button>

      {/* Navigation */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/10"
        onClick={handlePrevious}
        disabled={currentIndex === 0}
      >
        <ChevronLeft className="w-8 h-8" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/10"
        onClick={handleNext}
      >
        <ChevronRight className="w-8 h-8" />
      </Button>

      {/* Story Content */}
      <div className="relative w-full h-full max-w-md mx-auto">
        {/* Progress Bars */}
        <div className="absolute top-0 left-0 right-0 flex gap-1 p-2 z-10">
          {stories.map((_, index) => (
            <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white rounded-full transition-all duration-100"
                style={{ 
                  width: index < currentIndex ? '100%' : index === currentIndex ? `${progress}%` : '0%' 
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-8 left-0 right-0 flex items-center justify-between p-4 z-10">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10 border-2 border-white/30">
              <AvatarImage src={storyUser.avatar} />
              <AvatarFallback className="bg-[#b14aed] text-white">
                {storyUser.username[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-white font-medium">{storyUser.username}</p>
              <p className="text-white/60 text-xs">
                {new Date(currentStory.createdAt).toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
            <MoreHorizontal className="w-5 h-5" />
          </Button>
        </div>

        {/* Media */}
        <div className="w-full h-full flex items-center justify-center bg-black">
          {currentStory.mediaType === 'image' ? (
            <img 
              src={currentStory.mediaUrl} 
              alt="Story" 
              className="max-w-full max-h-full object-contain"
            />
          ) : (
            <video 
              src={currentStory.mediaUrl} 
              autoPlay 
              muted 
              loop 
              className="max-w-full max-h-full object-contain"
            />
          )}
        </div>

        {/* Caption */}
        {currentStory.caption && (
          <div className="absolute bottom-24 left-4 right-4 z-10">
            <p className="text-white text-lg font-medium drop-shadow-lg">
              {currentStory.caption}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Input
                type="text"
                placeholder="Reply to story..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="bg-white/20 border-white/20 text-white placeholder:text-white/50 pr-10 rounded-full"
                onKeyDown={(e) => e.key === 'Enter' && handleReply()}
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                onClick={handleReply}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className={`${isLiked ? 'text-red-500' : 'text-white'} hover:bg-white/10`}
              onClick={handleLike}
            >
              <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
            </Button>
          </div>

          {/* Viewers Count */}
          {currentStory.viewers.length > 0 && (
            <div className="mt-2 flex items-center gap-2 text-white/60 text-sm">
              <span>{currentStory.viewers.length} views</span>
            </div>
          )}
        </div>
      </div>

      {/* Tap Areas */}
      <div 
        className="absolute left-0 top-0 w-1/3 h-full cursor-pointer"
        onClick={handlePrevious}
      />
      <div 
        className="absolute right-0 top-0 w-1/3 h-full cursor-pointer"
        onClick={handleNext}
      />
    </div>
  );
}
