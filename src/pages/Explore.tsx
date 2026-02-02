import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { Search, TrendingUp, Users, Hash } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { gsap } from 'gsap';

export function Explore() {
  const { users, posts, currentUser, followUser, unfollowUser } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('trending');
  const exploreRef = useRef<HTMLDivElement>(null);

  const filteredUsers = users.filter(u => 
    u.id !== currentUser?.id && 
    u.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const trendingPosts = [...posts]
    .sort((a, b) => b.likes.length - a.likes.length)
    .slice(0, 9);

  useEffect(() => {
    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.from('.explore-item', {
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'expo.out',
      });
    }, exploreRef);

    return () => ctx.revert();
  }, []);

  const handleFollow = (userId: string) => {
    const isFollowing = currentUser?.following.includes(userId);
    if (isFollowing) {
      unfollowUser(userId);
    } else {
      followUser(userId);
    }
  };

  return (
    <div ref={exploreRef} className="max-w-6xl mx-auto py-6 px-4">
      {/* Search Bar */}
      <div className="explore-item mb-8">
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <Input
            type="text"
            placeholder="Search users, posts, or hashtags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 py-6 bg-white/5 border-white/10 text-white text-lg placeholder:text-white/30 rounded-full"
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="explore-item">
        <TabsList className="w-full justify-center bg-transparent border-b border-white/10 rounded-none h-auto p-0 mb-6">
          <TabsTrigger 
            value="trending" 
            className="flex items-center gap-2 px-6 py-3 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#b14aed] data-[state=active]:text-white text-white/50"
          >
            <TrendingUp className="w-4 h-4" />
            Trending
          </TabsTrigger>
          <TabsTrigger 
            value="users"
            className="flex items-center gap-2 px-6 py-3 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#b14aed] data-[state=active]:text-white text-white/50"
          >
            <Users className="w-4 h-4" />
            People
          </TabsTrigger>
          <TabsTrigger 
            value="tags"
            className="flex items-center gap-2 px-6 py-3 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#b14aed] data-[state=active]:text-white text-white/50"
          >
            <Hash className="w-4 h-4" />
            Tags
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trending" className="mt-0">
          {trendingPosts.length === 0 ? (
            <div className="text-center py-12">
              <TrendingUp className="w-12 h-12 mx-auto text-white/30 mb-4" />
              <p className="text-white/50">No trending posts yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {trendingPosts.map((post, index) => (
                <div 
                  key={post.id} 
                  className="explore-item aspect-square relative group cursor-pointer overflow-hidden rounded-xl"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {post.images.length > 0 ? (
                    <img 
                      src={post.images[0]} 
                      alt="Post" 
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                  ) : post.videos.length > 0 ? (
                    <video 
                      src={post.videos[0]} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#b14aed]/20 to-[#7b2cbf]/20 flex items-center justify-center p-4">
                      <p className="text-white/70 text-sm text-center line-clamp-4">
                        {post.content}
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                    <div className="flex items-center gap-6">
                      <span className="flex items-center gap-2 text-white font-medium">
                        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        {post.likes.length}
                      </span>
                      <span className="flex items-center gap-2 text-white font-medium">
                        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z"/>
                        </svg>
                        {post.comments.length}
                      </span>
                    </div>
                    <p className="text-white/70 text-sm mt-4">@{post.user.username}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="users" className="mt-0">
          {searchQuery && filteredUsers.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-12 h-12 mx-auto text-white/30 mb-4" />
              <p className="text-white/50">No users found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(searchQuery ? filteredUsers : users.filter(u => u.id !== currentUser?.id).slice(0, 9)).map((user, index) => {
                const isFollowing = currentUser?.following.includes(user.id);
                return (
                  <div 
                    key={user.id} 
                    className="explore-item bg-[#1a1a1a] rounded-xl p-4 border border-white/5"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="w-14 h-14">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback className="bg-[#b14aed] text-white">
                            {user.username[0]?.toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        {user.isOnline && (
                          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#1a1a1a]" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-white truncate">{user.username}</p>
                        <p className="text-sm text-white/50 truncate">{user.bio || 'No bio'}</p>
                        <p className="text-xs text-white/40">
                          {user.followers.length} followers
                        </p>
                      </div>
                    </div>
                    <Button
                      variant={isFollowing ? "outline" : "default"}
                      className={`w-full mt-4 ${
                        isFollowing 
                          ? 'border-white/20 text-white hover:bg-white/10' 
                          : 'bg-[#b14aed] hover:bg-[#7b2cbf] text-white'
                      }`}
                      onClick={() => handleFollow(user.id)}
                    >
                      {isFollowing ? 'Following' : 'Follow'}
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="tags" className="mt-0">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {['travel', 'photography', 'food', 'fashion', 'music', 'art', 'fitness', 'technology'].map((tag, index) => (
              <div 
                key={tag}
                className="explore-item bg-gradient-to-br from-[#b14aed]/20 to-[#7b2cbf]/20 rounded-xl p-6 text-center cursor-pointer hover:from-[#b14aed]/30 hover:to-[#7b2cbf]/30 transition-colors"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Hash className="w-8 h-8 mx-auto text-[#b14aed] mb-2" />
                <p className="text-white font-medium capitalize">{tag}</p>
                <p className="text-white/50 text-sm">{Math.floor(Math.random() * 10000)} posts</p>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
