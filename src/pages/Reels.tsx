import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { ReelCard } from '@/components/reels/ReelCard';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { gsap } from 'gsap';

export function Reels() {
  const { reels } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollTop = containerRef.current.scrollTop;
        const windowHeight = window.innerHeight;
        const newIndex = Math.round(scrollTop / windowHeight);
        setActiveIndex(newIndex);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  useEffect(() => {
    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.from('.reel-container', {
        scale: 0.95,
        opacity: 0,
        duration: 0.5,
        ease: 'expo.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative h-[calc(100vh-64px)]">
      {/* Create Reel Button */}
      <div className="absolute top-4 right-4 z-10">
        <Button
          className="bg-[#b14aed] hover:bg-[#7b2cbf] text-white"
          onClick={() => {
            const event = new CustomEvent('openCreateReel');
            window.dispatchEvent(event);
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Reel
        </Button>
      </div>

      {/* Reels Container */}
      <div 
        ref={containerRef}
        className="reel-container h-full overflow-y-auto snap-y snap-mandatory hide-scrollbar"
      >
        {reels.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-white/50">
            <p className="text-xl">No reels yet</p>
            <p className="text-sm mt-2">Create your first reel!</p>
          </div>
        ) : (
          reels.map((reel, index) => (
            <div 
              key={reel.id}
              className="h-screen snap-start"
            >
              <ReelCard 
                reel={reel} 
                isActive={index === activeIndex}
              />
            </div>
          ))
        )}
      </div>

      {/* Side Navigation */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
        {reels.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all ${
              index === activeIndex ? 'bg-white h-6' : 'bg-white/40'
            }`}
            onClick={() => {
              if (containerRef.current) {
                containerRef.current.scrollTo({
                  top: index * window.innerHeight,
                  behavior: 'smooth',
                });
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}
