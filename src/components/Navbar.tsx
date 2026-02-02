import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Menu, 
  Search, 
  Bell, 
  MessageCircle, 
  PlusSquare, 
  TrendingUp,
  Home,
  User,
  LogOut,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { gsap } from 'gsap';

export function Navbar() {
  const { 
    currentUser, 
    notifications, 
    isSidebarOpen, 
    setSidebarOpen, 
    setActiveTab, 
    activeTab,
    logout,
    setCurrentChat,
    markNotificationAsRead
  } = useStore();
  
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  
  const unreadNotifications = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.from('.nav-item', {
        y: -20,
        opacity: 0,
        duration: 0.4,
        stagger: 0.08,
        ease: 'expo.out',
      });
    }, navRef);
    
    return () => ctx.revert();
  }, []);

  const handleLogoHover = () => {
    if (logoRef.current) {
      gsap.to(logoRef.current, {
        scale: 1.05,
        duration: 0.3,
        ease: 'elastic.out(1, 0.5)',
      });
    }
  };

  const handleLogoLeave = () => {
    if (logoRef.current) {
      gsap.to(logoRef.current, {
        scale: 1,
        duration: 0.3,
        ease: 'expo.out',
      });
    }
  };

  const handleNavClick = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (tab === 'chat') {
      setCurrentChat(null);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return '❤️';
      case 'comment':
        return '💬';
      case 'follow':
        return '👤';
      case 'message':
        return '✉️';
      case 'mention':
        return '@';
      case 'payment':
        return '💰';
      default:
        return '🔔';
    }
  };

  return (
    <nav 
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5' 
          : 'bg-transparent'
      }`}
      style={{ marginLeft: isSidebarOpen ? '16rem' : '0' }}
    >
      <div className="h-full px-4 flex items-center justify-between max-w-[calc(100vw-16rem)]">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="nav-item text-white hover:bg-white/10"
            onClick={() => setSidebarOpen(!isSidebarOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          {/* Logo */}
          <div 
            ref={logoRef}
            className="nav-item cursor-pointer"
            onClick={() => handleNavClick('feed')}
            onMouseEnter={handleLogoHover}
            onMouseLeave={handleLogoLeave}
          >
            <span className="text-xl font-bold font-['Poppins']">
              <span className="text-white">Connect</span>
              <span className="gradient-text">X</span>
            </span>
          </div>
        </div>

        {/* Center Section - Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <NavButton 
            icon={<Home className="w-5 h-5" />}
            label="Home"
            isActive={activeTab === 'feed'}
            onClick={() => handleNavClick('feed')}
          />
          <NavButton 
            icon={<TrendingUp className="w-5 h-5" />}
            label="Explore"
            isActive={activeTab === 'explore'}
            onClick={() => handleNavClick('explore')}
          />
          <NavButton 
            icon={<MessageCircle className="w-5 h-5" />}
            label="Messages"
            isActive={activeTab === 'chat'}
            onClick={() => handleNavClick('chat')}
          />
          <NavButton 
            icon={<User className="w-5 h-5" />}
            label="Profile"
            isActive={activeTab === 'profile'}
            onClick={() => handleNavClick('profile')}
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className={`transition-all duration-300 ${isSearchOpen ? 'w-64' : 'w-auto'}`}>
            {isSearchOpen ? (
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white/10 border-white/10 text-white placeholder:text-white/50"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="nav-item text-white hover:bg-white/10"
                onClick={() => setIsSearchOpen(true)}
              >
                <Search className="w-5 h-5" />
              </Button>
            )}
          </div>

          {/* Create Post */}
          <Button
            variant="ghost"
            size="icon"
            className="nav-item text-white hover:bg-white/10"
            onClick={() => {
              const event = new CustomEvent('openCreatePost');
              window.dispatchEvent(event);
            }}
          >
            <PlusSquare className="w-5 h-5" />
          </Button>

          {/* Notifications */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="nav-item text-white hover:bg-white/10 relative"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#b14aed] rounded-full text-xs flex items-center justify-center font-medium">
                    {unreadNotifications > 9 ? '9+' : unreadNotifications}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent 
              className="w-80 p-0 bg-[#1a1a1a] border-white/10"
              align="end"
            >
              <div className="max-h-80 overflow-y-auto">
                <div className="p-3 border-b border-white/10">
                  <h3 className="font-semibold text-white">Notifications</h3>
                </div>
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-white/50">
                    No notifications yet
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 hover:bg-white/5 cursor-pointer transition-colors ${
                        !notification.isRead ? 'bg-[#b14aed]/10' : ''
                      }`}
                      onClick={() => markNotificationAsRead(notification.id)}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                        <div className="flex-1">
                          <p className="text-sm text-white">{notification.title}</p>
                          <p className="text-xs text-white/60">{notification.body}</p>
                          <p className="text-xs text-white/40 mt-1">
                            {new Date(notification.createdAt).toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                        {!notification.isRead && (
                          <span className="w-2 h-2 bg-[#b14aed] rounded-full flex-shrink-0 mt-1" />
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </PopoverContent>
          </Popover>

          {/* User Menu */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="nav-item p-1 hover:bg-white/10 rounded-full"
              >
                <div className="relative">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={currentUser?.avatar} />
                    <AvatarFallback className="bg-[#b14aed] text-white">
                      {currentUser?.username?.[0]?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  {currentUser?.isOnline && (
                    <span className="online-indicator" />
                  )}
                </div>
              </Button>
            </PopoverTrigger>
            <PopoverContent 
              className="w-56 p-2 bg-[#1a1a1a] border-white/10"
              align="end"
            >
              <div className="space-y-1">
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-white hover:bg-white/10"
                  onClick={() => handleNavClick('profile')}
                >
                  <User className="w-4 h-4" />
                  Profile
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-white hover:bg-white/10"
                  onClick={() => {
                    const event = new CustomEvent('openPaymentModal');
                    window.dispatchEvent(event);
                  }}
                >
                  <span className="w-4 h-4 flex items-center justify-center">$</span>
                  Send Money
                </Button>
                <div className="border-t border-white/10 my-1" />
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-red-400 hover:bg-red-500/10"
                  onClick={logout}
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </nav>
  );
}

function NavButton({ 
  icon, 
  label, 
  isActive, 
  onClick 
}: { 
  icon: React.ReactNode; 
  label: string; 
  isActive: boolean; 
  onClick: () => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleHover = () => {
    if (buttonRef.current && !isActive) {
      gsap.to(buttonRef.current, {
        y: -2,
        duration: 0.2,
        ease: 'expo.out',
      });
    }
  };

  const handleLeave = () => {
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        y: 0,
        duration: 0.2,
        ease: 'expo.out',
      });
    }
  };

  return (
    <Button
      ref={buttonRef}
      variant="ghost"
      className={`nav-item relative px-4 py-2 text-white hover:bg-white/10 transition-colors ${
        isActive ? 'text-[#b14aed]' : ''
      }`}
      onClick={onClick}
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
    >
      <div className="flex flex-col items-center gap-1">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      {isActive && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#b14aed] rounded-full" />
      )}
    </Button>
  );
}
