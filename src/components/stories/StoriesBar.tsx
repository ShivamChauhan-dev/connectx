import { useRef, useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import { Plus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { gsap } from 'gsap';

export function StoriesBar() {
  const { stories, currentUser, users } = useStore();
  const [, setSelectedStoryUserId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Get users with stories
  const usersWithStories = users.filter(user => 
    stories.some(story => story.userId === user.id && new Date(story.expiresAt) > new Date())
  );

  // Add current user at the beginning
  const allUsers = [currentUser!, ...usersWithStories.filter(u => u.id !== currentUser?.id)];

  useEffect(() => {
    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.from('.story-item', {
        scale: 0.8,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'back.out(1.7)',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleStoryClick = (userId: string) => {
    const userStories = stories.filter(s => s.userId === userId);
    if (userStories.length > 0) {
      setSelectedStoryUserId(userId);
      const event = new CustomEvent('viewStory', { detail: { userId, stories: userStories } });
      window.dispatchEvent(event);
    }
  };

  const handleCreateStory = () => {
    const event = new CustomEvent('openCreateStory');
    window.dispatchEvent(event);
  };

  const hasStory = (userId: string) => {
    return stories.some(s => s.userId === userId && new Date(s.expiresAt) > new Date());
  };

  const hasUnviewedStory = (userId: string) => {
    return stories.some(s => 
      s.userId === userId && 
      new Date(s.expiresAt) > new Date() &&
      !s.viewers.includes(currentUser?.id || '')
    );
  };

  return (
    <div 
      ref={containerRef}
      className="sticky top-16 z-30 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5"
    >
      <div 
        ref={scrollRef}
        className="flex items-center gap-4 px-4 py-3 overflow-x-auto hide-scrollbar"
      >
        {/* Create Story Button */}
        <div className="story-item flex-shrink-0">
          <div className="relative">
            <div 
              className="w-16 h-16 rounded-full bg-gradient-to-br from-[#b14aed] to-[#7b2cbf] p-[2px] cursor-pointer"
              onClick={handleCreateStory}
            >
              <div className="w-full h-full rounded-full bg-[#1a1a1a] flex items-center justify-center">
                <Plus className="w-6 h-6 text-[#b14aed]" />
              </div>
            </div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#b14aed] rounded-full p-0.5">
              <Plus className="w-3 h-3 text-white" />
            </div>
          </div>
          <p className="text-xs text-center mt-2 text-white/70">Add Story</p>
        </div>

        {/* User Stories */}
        {allUsers.map((user) => {
          const userHasStory = hasStory(user.id);
          const isUnviewed = hasUnviewedStory(user.id);

          if (!userHasStory && user.id !== currentUser?.id) return null;

          return (
            <div 
              key={user.id} 
              className="story-item flex-shrink-0 cursor-pointer"
              onClick={() => user.id === currentUser?.id ? handleCreateStory() : handleStoryClick(user.id)}
            >
              <div className="relative">
                {userHasStory ? (
                  <div className={`${isUnviewed ? 'story-ring' : 'story-ring-viewed'}`}>
                    <Avatar className="w-14 h-14">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="bg-[#b14aed] text-white">
                        {user.username[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                ) : (
                  <Avatar className="w-14 h-14 border-2 border-white/20">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="bg-[#b14aed] text-white">
                      {user.username[0]?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                )}
                {user.isOnline && user.id !== currentUser?.id && (
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#0a0a0a]" />
                )}
              </div>
              <p className="text-xs text-center mt-2 text-white/70 truncate max-w-[64px]">
                {user.id === currentUser?.id ? 'Your Story' : user.username}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
