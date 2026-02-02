import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface LikeAnimationProps {
  isVisible: boolean;
  onComplete: () => void;
}

export function LikeAnimation({ isVisible, onComplete }: LikeAnimationProps) {
  const heartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible && heartRef.current) {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        }
      });

      tl.fromTo(heartRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1.5, opacity: 1, duration: 0.2, ease: 'back.out(2)' }
      )
      .to(heartRef.current,
        { scale: 1, duration: 0.1, ease: 'power2.out' }
      )
      .to(heartRef.current,
        { scale: 0, opacity: 0, duration: 0.2, delay: 0.3, ease: 'power2.in' }
      );
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-none">
      <div ref={heartRef} className="relative">
        <svg 
          className="w-32 h-32 text-red-500" 
          viewBox="0 0 24 24" 
          fill="currentColor"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        {/* Particle effects */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-red-500 rounded-full"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${i * 60}deg) translateY(-60px)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
