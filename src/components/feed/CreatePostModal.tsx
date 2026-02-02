import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { X, Image, Video, MapPin, Smile, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { gsap } from 'gsap';

export function CreatePostModal() {
  const { currentUser, createPost } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('openCreatePost', handleOpen);
    return () => window.removeEventListener('openCreatePost', handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      gsap.from(modalRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 0.3,
        ease: 'back.out(1.7)',
      });
    }
  }, [isOpen]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const url = URL.createObjectURL(file);
        setImages(prev => [...prev, url]);
      });
    }
  };

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideos(prev => [...prev, url]);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const removeVideo = (index: number) => {
    setVideos(prev => prev.filter((_, i) => i !== index));
  };

  const handleCreate = async () => {
    if (!content.trim() && images.length === 0 && videos.length === 0) return;
    
    setIsCreating(true);
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    createPost(content, images, videos);
    
    // Reset and close
    setContent('');
    setImages([]);
    setVideos([]);
    setIsCreating(false);
    setIsOpen(false);
  };

  const handleClose = () => {
    setContent('');
    setImages([]);
    setVideos([]);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent 
        ref={modalRef}
        className="bg-[#1a1a1a] border-white/10 text-white max-w-lg"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-center">Create Post</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* User Info */}
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={currentUser?.avatar} />
              <AvatarFallback className="bg-[#b14aed] text-white">
                {currentUser?.username?.[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-white">{currentUser?.username}</p>
              <p className="text-xs text-white/50">Public</p>
            </div>
          </div>

          {/* Content Input */}
          <Textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[120px] bg-transparent border-0 text-white text-lg placeholder:text-white/40 resize-none focus-visible:ring-0"
          />

          {/* Media Preview */}
          {(images.length > 0 || videos.length > 0) && (
            <ScrollArea className="h-48 rounded-lg">
              <div className="flex gap-2 p-1">
                {images.map((image, index) => (
                  <div key={index} className="relative flex-shrink-0">
                    <img 
                      src={image} 
                      alt={`Preview ${index}`}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full hover:bg-red-600"
                      onClick={() => removeImage(index)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
                {videos.map((video, index) => (
                  <div key={index} className="relative flex-shrink-0">
                    <video 
                      src={video}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full hover:bg-red-600"
                      onClick={() => removeVideo(index)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}

          {/* Add to Post */}
          <div className="border border-white/10 rounded-lg p-3">
            <p className="text-sm text-white/60 mb-2">Add to your post</p>
            <div className="flex items-center gap-2">
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleImageSelect}
                />
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center hover:bg-green-500/30 transition-colors">
                  <Image className="w-5 h-5 text-green-500" />
                </div>
              </label>
              
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={handleVideoSelect}
                />
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center hover:bg-blue-500/30 transition-colors">
                  <Video className="w-5 h-5 text-blue-500" />
                </div>
              </label>
              
              <button className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center hover:bg-orange-500/30 transition-colors">
                <MapPin className="w-5 h-5 text-orange-500" />
              </button>
              
              <button className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center hover:bg-yellow-500/30 transition-colors">
                <Smile className="w-5 h-5 text-yellow-500" />
              </button>
            </div>
          </div>

          {/* Post Button */}
          <Button 
            className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf] text-white font-medium"
            onClick={handleCreate}
            disabled={(!content.trim() && images.length === 0 && videos.length === 0) || isCreating}
          >
            {isCreating ? (
              'Posting...'
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Post
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
