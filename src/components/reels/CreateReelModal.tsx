import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { X, Video, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { gsap } from 'gsap';

export function CreateReelModal() {
  const { createReel } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [caption, setCaption] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('openCreateReel', handleOpen);
    return () => window.removeEventListener('openCreateReel', handleOpen);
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

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      
      // Generate thumbnail from video
      const video = document.createElement('video');
      video.src = url;
      video.onloadeddata = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(video, 0, 0);
        setThumbnail(canvas.toDataURL());
      };
    }
  };

  const handleCreate = async () => {
    if (!videoUrl) return;
    
    setIsCreating(true);
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    createReel(videoUrl, thumbnail || videoUrl, caption);
    
    // Reset and close
    setVideoUrl('');
    setThumbnail('');
    setCaption('');
    setIsCreating(false);
    setIsOpen(false);
  };

  const handleClose = () => {
    setVideoUrl('');
    setThumbnail('');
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
          <DialogTitle className="text-xl font-semibold">Create Reel</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {!videoUrl ? (
            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center">
              <Video className="w-12 h-12 mx-auto text-white/40 mb-4" />
              <p className="text-white/60 mb-4">Upload a video for your reel</p>
              <p className="text-white/40 text-sm mb-4">MP4 or WebM, max 60 seconds</p>
              <div className="flex gap-3 justify-center">
                <label>
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={handleVideoSelect}
                  />
                  <Button variant="outline" className="border-white/20" asChild>
                    <span><Upload className="w-4 h-4 mr-2" /> Upload Video</span>
                  </Button>
                </label>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden">
                <video 
                  src={videoUrl} 
                  className="w-full aspect-[9/16] max-h-[300px] object-cover"
                  controls
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/70"
                  onClick={() => {
                    setVideoUrl('');
                    setThumbnail('');
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <Textarea
                placeholder="Write a caption..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/50"
              />
              
              <Button 
                className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf]"
                onClick={handleCreate}
                disabled={isCreating}
              >
                {isCreating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Uploading...
                  </>
                ) : (
                  'Share Reel'
                )}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
