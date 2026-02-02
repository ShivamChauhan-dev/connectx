import { useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import {
  Home,
  Compass,
  MessageCircle,
  Video,
  Settings,
  HelpCircle,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { gsap } from 'gsap';

export function Sidebar() {
  const {
    isSidebarOpen,
    setSidebarOpen,
    setActiveTab,
    activeTab,
    currentUser,
    logout
  } = useStore();

  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only animate on mobile/tablet
    if (window.innerWidth < 1024 && sidebarRef.current) {
      gsap.to(sidebarRef.current, {
        x: isSidebarOpen ? 0 : -280,
        duration: 0.3,
        ease: 'expo.out',
      });
    }
  }, [isSidebarOpen]);

  const menuItems = [
    { icon: Home, label: 'Home', tab: 'feed' as const },
    { icon: Compass, label: 'Explore', tab: 'explore' as const },
    { icon: Video, label: 'Reels', tab: 'reels' as const },
    { icon: MessageCircle, label: 'Messages', tab: 'chat' as const },
  ];

  const bottomItems = [
    { icon: Settings, label: 'Settings', action: () => handleTabClick('settings') },
    { icon: HelpCircle, label: 'Help Center', action: () => handleTabClick('help') },
  ];

  const handleTabClick = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className="fixed left-0 top-0 h-full w-64 bg-[#0a0a0a] border-r border-white/5 z-50 flex flex-col lg:translate-x-0"
        style={{ transform: typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'none' : 'translateX(-280px)' }}
      >
        {/* Logo */}
        <div className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#b14aed] to-[#7b2cbf] flex items-center justify-center">
            <span className="text-xl font-bold text-white">C</span>
          </div>
          <div>
            <h1 className="font-bold text-white font-['Poppins']">
              Connect<span className="text-[#b14aed]">X</span>
            </h1>
            <p className="text-xs text-white/50">Social Platform</p>
          </div>
        </div>

        <Separator className="bg-white/5" />

        {/* User Profile */}
        <div className="p-4">
          <div
            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors"
            onClick={() => handleTabClick('profile')}
          >
            <div className="relative">
              <Avatar className="w-12 h-12">
                <AvatarImage src={currentUser?.avatar} />
                <AvatarFallback className="bg-[#b14aed] text-white text-lg">
                  {currentUser?.username?.[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {currentUser?.isOnline && <span className="online-indicator" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white truncate">{currentUser?.username}</p>
              <p className="text-xs text-white/50 truncate">{currentUser?.email}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex justify-around mt-3 py-2">
            <div className="text-center">
              <p className="font-semibold text-white">{currentUser?.postsCount || 0}</p>
              <p className="text-xs text-white/50">Posts</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-white">{currentUser?.followers.length || 0}</p>
              <p className="text-xs text-white/50">Followers</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-white">{currentUser?.following.length || 0}</p>
              <p className="text-xs text-white/50">Following</p>
            </div>
          </div>
        </div>

        <Separator className="bg-white/5" />

        {/* Main Menu */}
        <div className="flex-1 overflow-y-auto py-2">
          <nav className="px-2 space-y-1">
            {menuItems.map((item) => (
              <SidebarButton
                key={item.tab}
                icon={item.icon}
                label={item.label}
                isActive={activeTab === item.tab}
                onClick={() => handleTabClick(item.tab)}
              />
            ))}
          </nav>

          <Separator className="bg-white/5 my-4" />

          <nav className="px-2 space-y-1">
            {bottomItems.map((item) => (
              <SidebarButton
                key={item.label}
                icon={item.icon}
                label={item.label}
                isActive={false}
                onClick={item.action}
              />
            ))}
          </nav>
        </div>

        <Separator className="bg-white/5" />

        {/* Logout */}
        <div className="p-2">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-red-400 hover:bg-red-500/10 hover:text-red-400"
            onClick={logout}
          >
            <LogOut className="w-5 h-5" />
            Logout
          </Button>
        </div>
      </div>
    </>
  );
}

function SidebarButton({
  icon: Icon,
  label,
  isActive,
  onClick
}: {
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleHover = () => {
    if (buttonRef.current && !isActive) {
      gsap.to(buttonRef.current, {
        x: 4,
        duration: 0.2,
        ease: 'expo.out',
      });
    }
  };

  const handleLeave = () => {
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        x: 0,
        duration: 0.2,
        ease: 'expo.out',
      });
    }
  };

  return (
    <Button
      ref={buttonRef}
      variant="ghost"
      className={`w-full justify-start gap-3 text-white/80 hover:text-white hover:bg-white/10 transition-colors ${isActive ? 'bg-[#b14aed]/20 text-[#b14aed]' : ''
        }`}
      onClick={onClick}
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
      {isActive && (
        <div className="ml-auto w-1.5 h-1.5 bg-[#b14aed] rounded-full" />
      )}
    </Button>
  );
}
