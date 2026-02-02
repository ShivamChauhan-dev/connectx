import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Grid, 
  Bookmark, 
  Heart, 
  MessageCircle, 
  Settings, 
  Calendar,
  Edit
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { gsap } from 'gsap';

export function Profile() {
  const { currentUser, posts, reels, updateProfile } = useStore();
  const [activeTab, setActiveTab] = useState('posts');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    username: currentUser?.username || '',
    bio: currentUser?.bio || '',
    avatar: currentUser?.avatar || '',
  });
  const profileRef = useRef<HTMLDivElement>(null);

  const userPosts = posts.filter(p => p.userId === currentUser?.id);
  const userReels = reels.filter(r => r.userId === currentUser?.id);

  useEffect(() => {
    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.from('.profile-section', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'expo.out',
      });
    }, profileRef);

    return () => ctx.revert();
  }, []);

  const handleSaveProfile = () => {
    updateProfile({
      username: editForm.username,
      bio: editForm.bio,
      avatar: editForm.avatar,
    });
    setIsEditModalOpen(false);
  };

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-64px)]">
        <p className="text-white/50">Please log in to view your profile</p>
      </div>
    );
  }

  return (
    <div ref={profileRef} className="max-w-4xl mx-auto py-8 px-4">
      {/* Profile Header */}
      <div className="profile-section flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
        {/* Avatar */}
        <div className="relative">
          <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-[#b14aed]/30">
            <AvatarImage src={currentUser.avatar} />
            <AvatarFallback className="bg-[#b14aed] text-white text-4xl">
              {currentUser.username[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          {currentUser.isOnline && (
            <span className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-[#0a0a0a]" />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
            <h1 className="text-2xl font-semibold text-white">{currentUser.username}</h1>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => setIsEditModalOpen(true)}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex justify-center md:justify-start gap-8 mb-4">
            <div className="text-center">
              <p className="text-xl font-semibold text-white">{userPosts.length}</p>
              <p className="text-sm text-white/50">Posts</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-semibold text-white">{currentUser.followers.length}</p>
              <p className="text-sm text-white/50">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-semibold text-white">{currentUser.following.length}</p>
              <p className="text-sm text-white/50">Following</p>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <p className="text-white/90">{currentUser.bio || 'No bio yet'}</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-white/50">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Joined {new Date(currentUser.createdAt).toLocaleDateString([], { month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="profile-section">
        <TabsList className="w-full justify-center bg-transparent border-b border-white/10 rounded-none h-auto p-0">
          <TabsTrigger 
            value="posts" 
            className="flex items-center gap-2 px-8 py-4 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#b14aed] data-[state=active]:text-white text-white/50"
          >
            <Grid className="w-4 h-4" />
            Posts
          </TabsTrigger>
          <TabsTrigger 
            value="reels"
            className="flex items-center gap-2 px-8 py-4 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#b14aed] data-[state=active]:text-white text-white/50"
          >
            <Heart className="w-4 h-4" />
            Reels
          </TabsTrigger>
          <TabsTrigger 
            value="saved"
            className="flex items-center gap-2 px-8 py-4 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#b14aed] data-[state=active]:text-white text-white/50"
          >
            <Bookmark className="w-4 h-4" />
            Saved
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="mt-6">
          {userPosts.length === 0 ? (
            <div className="text-center py-12">
              <Grid className="w-12 h-12 mx-auto text-white/30 mb-4" />
              <p className="text-white/50">No posts yet</p>
              <p className="text-white/30 text-sm mt-2">Share your first post with the world</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1 md:gap-4">
              {userPosts.map((post) => (
                <div 
                  key={post.id} 
                  className="aspect-square relative group cursor-pointer overflow-hidden rounded-lg"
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
                    <div className="w-full h-full bg-white/5 flex items-center justify-center">
                      <p className="text-white/30 text-sm p-2 text-center line-clamp-3">
                        {post.content}
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                    <span className="flex items-center gap-2 text-white">
                      <Heart className="w-5 h-5 fill-current" />
                      {post.likes.length}
                    </span>
                    <span className="flex items-center gap-2 text-white">
                      <MessageCircle className="w-5 h-5 fill-current" />
                      {post.comments.length}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="reels" className="mt-6">
          {userReels.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="w-12 h-12 mx-auto text-white/30 mb-4" />
              <p className="text-white/50">No reels yet</p>
              <p className="text-white/30 text-sm mt-2">Create your first reel</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1 md:gap-4">
              {userReels.map((reel) => (
                <div 
                  key={reel.id} 
                  className="aspect-[9/16] relative group cursor-pointer overflow-hidden rounded-lg"
                >
                  <img 
                    src={reel.thumbnail} 
                    alt="Reel" 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                    <span className="flex items-center gap-2 text-white">
                      <Heart className="w-5 h-5 fill-current" />
                      {reel.likes.length}
                    </span>
                    <span className="flex items-center gap-2 text-white">
                      <MessageCircle className="w-5 h-5 fill-current" />
                      {reel.comments.length}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="saved" className="mt-6">
          <div className="text-center py-12">
            <Bookmark className="w-12 h-12 mx-auto text-white/30 mb-4" />
            <p className="text-white/50">No saved posts</p>
            <p className="text-white/30 text-sm mt-2">Save posts to view them later</p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Profile Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="bg-[#1a1a1a] border-white/10 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-white/60 mb-2 block">Username</label>
              <Input
                value={editForm.username}
                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-2 block">Bio</label>
              <Textarea
                value={editForm.bio}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                className="bg-white/5 border-white/10 text-white"
                rows={4}
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-2 block">Avatar URL</label>
              <Input
                value={editForm.avatar}
                onChange={(e) => setEditForm({ ...editForm, avatar: e.target.value })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <Button 
              className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf]"
              onClick={handleSaveProfile}
            >
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
