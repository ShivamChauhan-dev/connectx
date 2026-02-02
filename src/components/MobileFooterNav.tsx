import { useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { Home, Play, Send, Bell } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { gsap } from 'gsap';

export function MobileFooterNav() {
  const { activeTab, setActiveTab, currentUser, notifications, chats } = useStore();
  const footerRef = useRef<HTMLElement>(null);

  const unreadNotifications = notifications.filter(n => !n.isRead).length;
  const unreadMessages = chats.reduce((acc, chat) => acc + chat.unreadCount, 0);

  useEffect(() => {
    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.from('.footer-nav-item', {
        y: 20,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'expo.out',
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const navItems = [
    { icon: Home, label: 'Home', tab: 'feed' as const },
    { icon: Play, label: 'Reels', tab: 'reels' as const },
    { icon: Send, label: 'Messages', tab: 'chat' as const, badge: unreadMessages },
    { icon: Bell, label: 'Notifications', tab: 'notifications' as const, badge: unreadNotifications },
  ];

  return (
    <nav 
      ref={footerRef}
      className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/5 lg:hidden"
    >
      <div className="flex items-center justify-around h-16 px-2 pb-safe">
        {navItems.map((item) => (
          <button
            key={item.tab}
            className="footer-nav-item relative flex flex-col items-center justify-center p-2"
            onClick={() => setActiveTab(item.tab)}
          >
            <div className="relative">
              <item.icon 
                className={`w-6 h-6 transition-colors ${
                  activeTab === item.tab ? 'text-[#b14aed]' : 'text-white'
                }`} 
              />
              {item.badge && item.badge > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center font-medium text-white">
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}
            </div>
            {activeTab === item.tab && (
              <span className="absolute -bottom-1 w-1 h-1 bg-[#b14aed] rounded-full" />
            )}
          </button>
        ))}
        
        {/* Profile Button */}
        <button
          className="footer-nav-item relative flex flex-col items-center justify-center p-2"
          onClick={() => setActiveTab('profile')}
        >
          <div className="relative">
            <Avatar className="w-7 h-7">
              <AvatarImage src={currentUser?.avatar} />
              <AvatarFallback className="bg-[#b14aed] text-white text-xs">
                {currentUser?.username?.[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {unreadNotifications > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full border-2 border-[#0a0a0a]" />
            )}
          </div>
          {activeTab === 'profile' && (
            <span className="absolute -bottom-1 w-1 h-1 bg-[#b14aed] rounded-full" />
          )}
        </button>
      </div>
      
      {/* iOS Home Indicator */}
      <div className="h-1 w-32 bg-white/30 rounded-full mx-auto mb-2" />
    </nav>
  );
}
