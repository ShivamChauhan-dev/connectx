import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Heart, 
  MessageCircle, 
  Send, 
  MoreHorizontal,
  Volume2,
  VolumeX,
  Music,
  UserPlus,
  UserCheck,
  Bookmark
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { ShareModal } from '@/components/ShareModal';
import { gsap } from 'gsap';
import type { Reel } from '@/types';

interface ReelCardProps {
  reel: Reel;
  isActive: boolean;
}

export function ReelCard({ reel, isActive }: ReelCardProps) {
  const { currentUser, likeReel, unlikeReel, commentOnReel, shareReel, viewReel, followUser, unfollowUser } = useStore();
  const [isLiked, setIsLiked] = useState(reel.likes.includes(currentUser?.id || ''));
  const [likesCount, setLikesCount] = useState(reel.likes.length);
  const [isMuted, setIsMuted] = useState(true);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isFollowing, setIsFollowing] = useState(currentUser?.following.includes(reel.userId) || false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showLikeAnim, setShowLikeAnim] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.play();
        viewReel(reel.id);
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isActive, reel.id, viewReel]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleLike = () => {
    if (isLiked) {
      unlikeReel(reel.id);
      setLikesCount(prev => prev - 1);
    } else {
      likeReel(reel.id);
      setLikesCount(prev => prev + 1);
      setShowLikeAnim(true);
      setTimeout(() => setShowLikeAnim(false), 500);
    }
    setIsLiked(!isLiked);
  };

  const handleDoubleTap = () => {
    if (!isLiked) {
      likeReel(reel.id);
      setLikesCount(prev => prev + 1);
      setIsLiked(true);
      setShowLikeAnim(true);
      setTimeout(() => setShowLikeAnim(false), 500);
    }
  };

  const handleFollow = () => {
    if (isFollowing) {
      unfollowUser(reel.userId);
    } else {
      followUser(reel.userId);
    }
    setIsFollowing(!isFollowing);
  };

  const handleComment = () => {
    if (commentText.trim()) {
      commentOnReel(reel.id, commentText);
      setCommentText('');
    }
  };

  const handleShare = () => {
    shareReel(reel.id);
    setShowShareModal(true);
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  return (
    <div 
      ref={cardRef}
      className="relative w-full h-screen bg-black overflow-hidden"
    >
      {/* Video */}
      <video
        ref={videoRef}
        src={reel.videoUrl}
        loop
        playsInline
        className="w-full h-full object-cover"
        poster={reel.thumbnail}
        onClick={handleDoubleTap}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

      {/* Mute Button */}
      <button
        className="absolute top-20 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white z-10"
        onClick={() => setIsMuted(!isMuted)}
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* Like Animation */}
      {showLikeAnim && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <svg 
            className="w-32 h-32 text-red-500 animate-ping" 
            viewBox="0 0 24 24" 
            fill="currentColor"
            style={{ animationDuration: '0.5s', animationIterationCount: '1' }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
      )}

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        {/* User Info */}
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-10 h-10 border-2 border-white/30">
            <AvatarImage src={reel.user.avatar} />
            <AvatarFallback className="bg-[#b14aed] text-white">
              {reel.user.username[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-medium text-white">{reel.user.username}</p>
            <p className="text-xs text-white/60">{formatViews(reel.views)} views</p>
          </div>
          {reel.userId !== currentUser?.id && (
            <Button
              variant={isFollowing ? "outline" : "default"}
              size="sm"
              className={`${
                isFollowing 
                  ? 'border-white/30 text-white hover:bg-white/10' 
                  : 'bg-white text-black hover:bg-white/90'
              }`}
              onClick={handleFollow}
            >
              {isFollowing ? (
                <>
                  <UserCheck className="w-4 h-4 mr-1" />
                  Following
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-1" />
                  Follow
                </>
              )}
            </Button>
          )}
        </div>

        {/* Caption */}
        <p className="text-white text-sm mb-3 line-clamp-3">{reel.caption}</p>

        {/* Music */}
        <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
          <Music className="w-4 h-4" />
          <span className="truncate">Original Sound - {reel.user.username}</span>
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="absolute right-4 bottom-20 flex flex-col items-center gap-4">
        <ActionButton
          icon={<Heart className={`w-7 h-7 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />}
          count={likesCount}
          onClick={handleLike}
          isActive={isLiked}
        />
        <ActionButton
          icon={<MessageCircle className="w-7 h-7" />}
          count={reel.comments.length}
          onClick={() => setShowComments(!showComments)}
        />
        <ActionButton
          icon={<Send className="w-7 h-7" />}
          count={reel.shares}
          onClick={handleShare}
        />
        <button
          className={`flex flex-col items-center ${isBookmarked ? 'text-[#b14aed]' : 'text-white'}`}
          onClick={() => setIsBookmarked(!isBookmarked)}
        >
          <Bookmark className={`w-7 h-7 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/10"
        >
          <MoreHorizontal className="w-7 h-7" />
        </Button>
        <Avatar className="w-10 h-10 border-2 border-white/30">
          <AvatarImage src={reel.user.avatar} />
          <AvatarFallback className="bg-[#b14aed] text-white text-xs">
            {reel.user.username[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </div>

      {/* Comments Sheet */}
      {showComments && (
        <div className="absolute bottom-0 left-0 right-0 bg-[#1a1a1a] rounded-t-2xl max-h-[50vh] overflow-hidden z-30">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-semibold text-white">Comments ({reel.comments.length})</h3>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={() => setShowComments(false)}
            >
              <span className="text-xl">×</span>
            </Button>
          </div>
          <div className="p-4 max-h-[30vh] overflow-y-auto">
            {reel.comments.length === 0 ? (
              <p className="text-center text-white/50">No comments yet</p>
            ) : (
              reel.comments.map((comment) => (
                <div key={comment.id} className="flex gap-3 mb-4">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={comment.user.avatar} />
                    <AvatarFallback className="bg-[#b14aed] text-white text-xs">
                      {comment.user.username[0]?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-white">{comment.user.username}</p>
                    <p className="text-sm text-white/80">{comment.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="p-4 border-t border-white/10 flex gap-2">
            <Input
              type="text"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 bg-white/5 border-white/10 text-white"
              onKeyDown={(e) => e.key === 'Enter' && handleComment()}
            />
            <Button
              className="bg-[#b14aed] hover:bg-[#7b2cbf]"
              onClick={handleComment}
              disabled={!commentText.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Share Modal */}
      <ShareModal
        reelId={reel.id}
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
      />
    </div>
  );
}

function ActionButton({ 
  icon, 
  count, 
  onClick, 
  isActive 
}: { 
  icon: React.ReactNode; 
  count: number; 
  onClick: () => void;
  isActive?: boolean;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    onClick();
    if (buttonRef.current && !isActive) {
      gsap.fromTo(buttonRef.current,
        { scale: 1 },
        { scale: 1.2, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }
      );
    }
  };

  return (
    <div className="flex flex-col items-center">
      <button
        ref={buttonRef}
        className="text-white hover:scale-110 transition-transform w-12 h-12 flex items-center justify-center"
        onClick={handleClick}
      >
        {icon}
      </button>
      <span className="text-white text-xs font-medium">{count > 0 ? count : ''}</span>
    </div>
  );
}
