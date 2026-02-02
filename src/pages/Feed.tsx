import { useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { PostCard } from '@/components/feed/PostCard';
import { gsap } from 'gsap';

export function Feed() {
  const { posts } = useStore();
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animation for posts
    const ctx = gsap.context(() => {
      gsap.from('.feed-post', {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'expo.out',
      });
    }, feedRef);

    return () => ctx.revert();
  }, [posts]);

  return (
    <div ref={feedRef} className="max-w-2xl mx-auto py-6 px-4">
      {/* Posts Feed */}
      <div className="space-y-6">
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-white/50 text-lg">No posts yet</p>
            <p className="text-white/30 text-sm mt-2">Be the first to share something!</p>
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="feed-post">
              <PostCard post={post} />
            </div>
          ))
        )}
      </div>

      {/* Load More */}
      {posts.length > 0 && (
        <div className="text-center py-8">
          <p className="text-white/30 text-sm">You've reached the end</p>
        </div>
      )}
    </div>
  );
}
