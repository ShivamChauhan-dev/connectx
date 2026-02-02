import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { X, Image, Video, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { gsap } from 'gsap';

export function CreateStoryModal() {
  const { createStory } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [caption, setCaption] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('openCreateStory', handleOpen);
    return () => window.removeEventListener('openCreateStory', handleOpen);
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

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMediaUrl(url);
      setMediaType(type);
    }
  };

  const handleCreate = async () => {
    if (!mediaUrl) return;
    
    setIsCreating(true);
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    createStory(mediaUrl, mediaType, caption);
    
    // Reset and close
    setMediaUrl('');
    setCaption('');
    setIsCreating(false);
    setIsOpen(false);
  };

  const handleClose = () => {
    setMediaUrl('');
    setCaption('');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent 
        ref={modalRef}
        className="bg-[#1a1a1a] border-white/10 text-white max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Create Story</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="image" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white/5">
            <TabsTrigger 
              value="image" 
              className="data-[state=active]:bg-[#b14aed]"
              onClick={() => setMediaType('image')}
            >
              <Image className="w-4 h-4 mr-2" />
              Image
            </TabsTrigger>
            <TabsTrigger 
              value="video"
              className="data-[state=active]:bg-[#b14aed]"
              onClick={() => setMediaType('video')}
            >
              <Video className="w-4 h-4 mr-2" />
              Video
            </TabsTrigger>
          </TabsList>

          <TabsContent value="image" className="mt-4">
            {!mediaUrl ? (
              <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center">
                <Image className="w-12 h-12 mx-auto text-white/40 mb-4" />
                <p className="text-white/60 mb-4">Select an image for your story</p>
                <div className="flex gap-3 justify-center">
                  <label>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileSelect(e, 'image')}
                    />
                    <Button variant="outline" className="border-white/20" asChild>
                      <span><Camera className="w-4 h-4 mr-2" /> Upload</span>
                    </Button>
                  </label>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden">
                  <img 
                    src={mediaUrl} 
                    alt="Preview" 
                    className="w-full aspect-[9/16] object-cover"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/70"
                    onClick={() => setMediaUrl('')}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <Textarea
                  placeholder="Add a caption..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/50"
                />
                <Button 
                  className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf]"
                  onClick={handleCreate}
                  disabled={isCreating}
                >
                  {isCreating ? 'Creating...' : 'Share to Story'}
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="video" className="mt-4">
            {!mediaUrl ? (
              <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center">
                <Video className="w-12 h-12 mx-auto text-white/40 mb-4" />
                <p className="text-white/60 mb-4">Select a video for your story</p>
                <label>
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => handleFileSelect(e, 'video')}
                  />
                  <Button variant="outline" className="border-white/20" asChild>
                    <span><Video className="w-4 h-4 mr-2" /> Upload Video</span>
                  </Button>
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden">
                  <video 
                    src={mediaUrl} 
                    className="w-full aspect-[9/16] object-cover"
                    controls
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/70"
                    onClick={() => setMediaUrl('')}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <Textarea
                  placeholder="Add a caption..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/50"
                />
                <Button 
                  className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf]"
                  onClick={handleCreate}
                  disabled={isCreating}
                >
                  {isCreating ? 'Creating...' : 'Share to Story'}
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
