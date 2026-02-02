import { useState } from 'react';
import { Plus, Image, Video } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function CreateButton() {
  const [isOpen, setIsOpen] = useState(false);

  const handleCreatePost = () => {
    setIsOpen(false);
    const event = new CustomEvent('openCreatePost');
    window.dispatchEvent(event);
  };

  const handleCreateStory = () => {
    setIsOpen(false);
    const event = new CustomEvent('openCreateStory');
    window.dispatchEvent(event);
  };

  const handleCreateReel = () => {
    setIsOpen(false);
    const event = new CustomEvent('openCreateReel');
    window.dispatchEvent(event);
  };

  return (
    <>
      {/* Floating Create Button - Mobile */}
      <button
        className="fixed bottom-20 right-4 z-40 w-14 h-14 bg-gradient-to-r from-[#b14aed] to-[#7b2cbf] rounded-full flex items-center justify-center shadow-lg shadow-[#b14aed]/30 lg:hidden"
        onClick={() => setIsOpen(true)}
      >
        <Plus className="w-7 h-7 text-white" />
      </button>

      {/* Create Options Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-[#1a1a1a] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">Create</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            <button
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              onClick={handleCreatePost}
            >
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Image className="w-6 h-6 text-blue-500" />
              </div>
              <div className="text-left">
                <p className="font-medium text-white">Post</p>
                <p className="text-sm text-white/50">Share a photo or video</p>
              </div>
            </button>

            <button
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              onClick={handleCreateStory}
            >
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Plus className="w-6 h-6 text-purple-500" />
              </div>
              <div className="text-left">
                <p className="font-medium text-white">Story</p>
                <p className="text-sm text-white/50">Share a moment that disappears</p>
              </div>
            </button>

            <button
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              onClick={handleCreateReel}
            >
              <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center">
                <Video className="w-6 h-6 text-pink-500" />
              </div>
              <div className="text-left">
                <p className="font-medium text-white">Reel</p>
                <p className="text-sm text-white/50">Create a short video</p>
              </div>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
