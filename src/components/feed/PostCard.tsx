import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Bookmark, 
  MoreHorizontal, 
  Share2,
  Smile
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ShareModal } from '@/components/ShareModal';
import { gsap } from 'gsap';
import type { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { currentUser, likePost, unlikePost, commentOnPost, sharePost, deletePost, followUser, unfollowUser } = useStore();
  const [isLiked, setIsLiked] = useState(post.likes.includes(currentUser?.id || ''));
  const [likesCount, setLikesCount] = useState(post.likes.length);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showLikeAnim, setShowLikeAnim] = useState(false);
  const [isFollowing, setIsFollowing] = useState(currentUser?.following.includes(post.userId) || false);
  const cardRef = useRef<HTMLDivElement>(null);
  const likeButtonRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.5,
        ease: 'expo.out',
      });
    }, cardRef);

    return () => ctx.revert();
  }, []);

  const handleLike = () => {
    if (isLiked) {
      unlikePost(post.id);
      setLikesCount(prev => prev - 1);
    } else {
      likePost(post.id);
      setLikesCount(prev => prev + 1);
      
      // Like animation
      if (likeButtonRef.current) {
        gsap.fromTo(likeButtonRef.current,
          { scale: 1 },
          { scale: 1.3, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }
        );
      }
    }
    setIsLiked(!isLiked);
  };

  const handleDoubleTap = () => {
    if (!isLiked) {
      likePost(post.id);
      setLikesCount(prev => prev + 1);
      setIsLiked(true);
      setShowLikeAnim(true);
    }
  };

  const handleFollow = () => {
    if (isFollowing) {
      unfollowUser(post.userId);
    } else {
      followUser(post.userId);
    }
    setIsFollowing(!isFollowing);
  };

  const handleComment = () => {
    if (commentText.trim()) {
      commentOnPost(post.id, commentText);
      setCommentText('');
    }
  };

  const handleShare = () => {
    sharePost(post.id);
    setShowShareModal(true);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this post?')) {
      deletePost(post.id);
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <div 
      ref={cardRef}
      className="bg-[#1a1a1a] rounded-xl border border-white/5 overflow-hidden card-hover"
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="w-10 h-10">
              <AvatarImage src={post.user.avatar} />
              <AvatarFallback className="bg-[#b14aed] text-white">
                {post.user.username[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {post.user.isOnline && <span className="online-indicator" />}
          </div>
          <div>
            <p className="font-medium text-white">{post.user.username}</p>
            <p className="text-xs text-white/50">{formatTimeAgo(post.createdAt)}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {post.userId !== currentUser?.id && (
            <Button
              variant={isFollowing ? "outline" : "default"}
              size="sm"
              className={`${
                isFollowing 
                  ? 'border-white/20 text-white hover:bg-white/10 h-8' 
                  : 'bg-[#b14aed] hover:bg-[#7b2cbf] text-white h-8'
              }`}
              onClick={handleFollow}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </Button>
          )}
          
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/10">
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-40 p-1 bg-[#1a1a1a] border-white/10">
              <Button
                variant="ghost"
                className="w-full justify-start text-white hover:bg-white/10"
                onClick={handleShare}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              {post.userId === currentUser?.id && (
                <Button
                  variant="ghost"
                  className="w-full justify-start text-red-400 hover:bg-red-500/10"
                  onClick={handleDelete}
                >
                  Delete
                </Button>
              )}
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Content */}
      {post.content && (
        <div className="px-4 pb-3">
          <p className="text-white/90 whitespace-pre-wrap">{post.content}</p>
        </div>
      )}

      {/* Media */}
      {(post.images.length > 0 || post.videos.length > 0) && (
        <div className="relative" ref={imageRef}>
          {post.images.length > 0 && (
            <div 
              className="relative"
              onDoubleClick={handleDoubleTap}
            >
              <img 
                src={post.images[currentImageIndex]} 
                alt="Post" 
                className="w-full aspect-square object-cover"
              />
              
              {/* Double tap heart animation */}
              {showLikeAnim && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <svg 
                    className="w-24 h-24 text-red-500 animate-ping" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                    style={{ animationDuration: '0.5s', animationIterationCount: '1' }}
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </div>
              )}
              
              {post.images.length > 1 && (
                <>
                  <button
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white"
                    onClick={() => setCurrentImageIndex(prev => Math.max(0, prev - 1))}
                    disabled={currentImageIndex === 0}
                  >
                    ‹
                  </button>
                  <button
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white"
                    onClick={() => setCurrentImageIndex(prev => Math.min(post.images.length - 1, prev + 1))}
                    disabled={currentImageIndex === post.images.length - 1}
                  >
                    ›
                  </button>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                    {post.images.map((_, idx) => (
                      <span 
                        key={idx}
                        className={`w-1.5 h-1.5 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
          {post.videos.length > 0 && (
            <video 
              src={post.videos[0]} 
              controls 
              className="w-full aspect-square object-cover"
            />
          )}
        </div>
      )}

      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <button
              ref={likeButtonRef}
              onClick={handleLike}
              className={`transition-colors ${isLiked ? 'text-red-500' : 'text-white hover:text-red-400'}`}
            >
              <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
            </button>
            <button 
              onClick={() => setShowComments(!showComments)}
              className="text-white hover:text-[#b14aed] transition-colors"
            >
              <MessageCircle className="w-6 h-6" />
            </button>
            <button 
              onClick={handleShare}
              className="text-white hover:text-[#b14aed] transition-colors"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`transition-colors ${isBookmarked ? 'text-[#b14aed]' : 'text-white hover:text-[#b14aed]'}`}
          >
            <Bookmark className={`w-6 h-6 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Likes Count */}
        {likesCount > 0 && (
          <p className="text-sm text-white font-medium mb-1">
            {likesCount.toLocaleString()} likes
          </p>
        )}

        {/* Comments Preview */}
        {post.comments.length > 0 && !showComments && (
          <button 
            onClick={() => setShowComments(true)}
            className="text-sm text-white/50 hover:text-white/70"
          >
            View all {post.comments.length} comments
          </button>
        )}

        {/* Comments Section */}
        {showComments && (
          <div className="mt-3 space-y-3">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex gap-2">
                <Avatar className="w-6 h-6">
                  <AvatarImage src={comment.user.avatar} />
                  <AvatarFallback className="bg-[#b14aed] text-white text-xs">
                    {comment.user.username[0]?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <span className="text-sm font-medium text-white">{comment.user.username}</span>
                  <span className="text-sm text-white/80 ml-2">{comment.content}</span>
                  <p className="text-xs text-white/40 mt-0.5">
                    {formatTimeAgo(comment.createdAt)}
                  </p>
                </div>
              </div>
            ))}
            <button 
              onClick={() => setShowComments(false)}
              className="text-sm text-white/50 hover:text-white/70"
            >
              Hide comments
            </button>
          </div>
        )}

        {/* Add Comment */}
        <div className="mt-3 flex items-center gap-2">
          <Input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="flex-1 bg-transparent border-0 border-b border-white/10 rounded-none text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-[#b14aed]"
            onKeyDown={(e) => e.key === 'Enter' && handleComment()}
          />
          {commentText.trim() && (
            <Button
              variant="ghost"
              size="sm"
              className="text-[#b14aed] hover:bg-[#b14aed]/10"
              onClick={handleComment}
            >
              Post
            </Button>
          )}
          <Button variant="ghost" size="icon" className="text-white/40 hover:text-white">
            <Smile className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Share Modal */}
      <ShareModal 
        postId={post.id}
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
      />
    </div>
  );
}
