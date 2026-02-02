import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { Search, X, TrendingUp, Hash, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

export function SearchModal() {
  const { users, currentUser, posts, setActiveTab } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setSearchTab] = useState<'all' | 'users' | 'tags'>('all');

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('openSearch', handleOpen);
    return () => window.removeEventListener('openSearch', handleOpen);
  }, []);

  const filteredUsers = users.filter(u => 
    u.id !== currentUser?.id && 
    u.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPosts = posts.filter(p =>
    p.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const trendingTags = ['travel', 'photography', 'food', 'fashion', 'music', 'art', 'fitness', 'technology'];

  const handleUserClick = () => {
    setIsOpen(false);
  };

  const handleTagClick = () => {
    setActiveTab('explore');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="bg-[#0a0a0a] border-white/5 text-white max-w-lg h-[80vh] p-0">
        <DialogHeader className="p-4 border-b border-white/5">
          <DialogTitle className="text-xl font-semibold">Search</DialogTitle>
        </DialogHeader>

        {/* Search Input */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              type="text"
              placeholder="Search users, posts, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/40"
              autoFocus
            />
            {searchQuery && (
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                onClick={() => setSearchQuery('')}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        {!searchQuery && (
          <div className="flex gap-2 px-4 pb-2">
            {(['all', 'users', 'tags'] as const).map((tab) => (
              <button
                key={tab}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-[#b14aed] text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
                onClick={() => setSearchTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        )}

        <ScrollArea className="flex-1">
          {searchQuery ? (
            // Search Results
            <div className="p-4 space-y-4">
              {filteredUsers.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-white/50 mb-2">Users</h3>
                  <div className="space-y-2">
                    {filteredUsers.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors"
                        onClick={handleUserClick}
                      >
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback className="bg-[#b14aed] text-white">
                            {user.username[0]?.toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium text-white">{user.username}</p>
                          <p className="text-sm text-white/50">{user.followers.length} followers</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredPosts.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-white/50 mb-2">Posts</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {filteredPosts.map((post) => (
                      <div
                        key={post.id}
                        className="aspect-square rounded-lg overflow-hidden bg-white/5"
                      >
                        {post.images[0] ? (
                          <img src={post.images[0]} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-2">
                            <p className="text-xs text-white/50 line-clamp-3">{post.content}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredUsers.length === 0 && filteredPosts.length === 0 && (
                <div className="text-center py-8 text-white/50">
                  <p>No results found</p>
                </div>
              )}
            </div>
          ) : (
            // Default Content
            <div className="p-4 space-y-6">
              {(activeTab === 'all' || activeTab === 'tags') && (
                <div>
                  <h3 className="text-sm font-medium text-white/50 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Trending Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {trendingTags.map((tag) => (
                      <button
                        key={tag}
                        className="px-4 py-2 rounded-full bg-white/5 hover:bg-[#b14aed]/20 text-white text-sm transition-colors flex items-center gap-1"
                        onClick={handleTagClick}
                      >
                        <Hash className="w-3 h-3" />
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(activeTab === 'all' || activeTab === 'users') && (
                <div>
                  <h3 className="text-sm font-medium text-white/50 mb-3 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Suggested Users
                  </h3>
                  <div className="space-y-2">
                    {users
                      .filter(u => u.id !== currentUser?.id)
                      .slice(0, 5)
                      .map((user) => (
                        <div
                          key={user.id}
                          className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors"
                          onClick={handleUserClick}
                        >
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback className="bg-[#b14aed] text-white">
                              {user.username[0]?.toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-medium text-white">{user.username}</p>
                            <p className="text-sm text-white/50">{user.bio || 'No bio'}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
