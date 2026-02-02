import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

import { 
  Heart, 
  MessageCircle, 
  UserPlus, 
  AtSign, 
  Share2, 
  Check, 
  Trash2, 
  Settings,
  Bell,
  TrendingUp,
  Video,
  Image as ImageIcon,
  CreditCard
} from 'lucide-react';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';

const notificationIcons: Record<string, React.ElementType> = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus,
  mention: AtSign,
  share: Share2,
  trending: TrendingUp,
  reel: Video,
  post: ImageIcon,
  payment: CreditCard,
  message: MessageCircle,
};

const notificationColors: Record<string, string> = {
  like: 'text-red-500 bg-red-500/10',
  comment: 'text-blue-500 bg-blue-500/10',
  follow: 'text-green-500 bg-green-500/10',
  mention: 'text-yellow-500 bg-yellow-500/10',
  share: 'text-purple-500 bg-purple-500/10',
  trending: 'text-orange-500 bg-orange-500/10',
  reel: 'text-pink-500 bg-pink-500/10',
  post: 'text-cyan-500 bg-cyan-500/10',
  payment: 'text-green-500 bg-green-500/10',
  message: 'text-blue-500 bg-blue-500/10',
};

export function Notifications() {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, clearNotification } = useStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailNotifications: true,
    likes: true,
    comments: true,
    follows: true,
    mentions: true,
    trending: false,
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [notifications]);

  const handleMarkAllRead = () => {
    markAllNotificationsAsRead();
  };

  const filteredNotifications = {
    all: notifications,
    unread: notifications.filter(n => !n.read),
    mentions: notifications.filter(n => n.type === 'mention'),
    likes: notifications.filter(n => n.type === 'like'),
  };

  if (showSettings) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] pb-20 lg:pb-0">
        <div className="sticky top-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSettings(false)}
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                <Check className="w-5 h-5" />
              </Button>
              <h1 className="text-lg font-semibold text-white">Notification Settings</h1>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-6">
          {/* Push Notifications */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider">Push Notifications</h3>
            <div className="bg-white/5 rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Enable Push Notifications</p>
                  <p className="text-sm text-white/50">Receive notifications on your device</p>
                </div>
                <Switch
                  checked={settings.pushNotifications}
                  onCheckedChange={(checked) => setSettings({ ...settings, pushNotifications: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Email Notifications</p>
                  <p className="text-sm text-white/50">Receive notifications via email</p>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
                />
              </div>
            </div>
          </div>

          {/* Notification Types */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider">Notification Types</h3>
            <div className="bg-white/5 rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Likes</p>
                    <p className="text-sm text-white/50">When someone likes your post</p>
                  </div>
                </div>
                <Switch
                  checked={settings.likes}
                  onCheckedChange={(checked) => setSettings({ ...settings, likes: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Comments</p>
                    <p className="text-sm text-white/50">When someone comments on your post</p>
                  </div>
                </div>
                <Switch
                  checked={settings.comments}
                  onCheckedChange={(checked) => setSettings({ ...settings, comments: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Follows</p>
                    <p className="text-sm text-white/50">When someone follows you</p>
                  </div>
                </div>
                <Switch
                  checked={settings.follows}
                  onCheckedChange={(checked) => setSettings({ ...settings, follows: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
                    <AtSign className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Mentions</p>
                    <p className="text-sm text-white/50">When someone mentions you</p>
                  </div>
                </div>
                <Switch
                  checked={settings.mentions}
                  onCheckedChange={(checked) => setSettings({ ...settings, mentions: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Trending</p>
                    <p className="text-sm text-white/50">Trending posts and topics</p>
                  </div>
                </div>
                <Switch
                  checked={settings.trending}
                  onCheckedChange={(checked) => setSettings({ ...settings, trending: checked })}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20 lg:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center justify-between p-4">
          <div>
            <h1 className="text-xl font-bold text-white">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-sm text-white/50">{unreadCount} unread</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSettings(true)}
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <Settings className="w-5 h-5" />
            </Button>
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleMarkAllRead}
                className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
              >
                <Check className="w-4 h-4 mr-1" />
                Mark all read
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <div className="px-4 pt-2">
          <TabsList className="w-full bg-white/5 p-1">
            <TabsTrigger value="all" className="flex-1 data-[state=active]:bg-purple-500">
              All
            </TabsTrigger>
            <TabsTrigger value="unread" className="flex-1 data-[state=active]:bg-purple-500">
              Unread {unreadCount > 0 && `(${unreadCount})`}
            </TabsTrigger>
            <TabsTrigger value="mentions" className="flex-1 data-[state=active]:bg-purple-500">
              Mentions
            </TabsTrigger>
            <TabsTrigger value="likes" className="flex-1 data-[state=active]:bg-purple-500">
              Likes
            </TabsTrigger>
          </TabsList>
        </div>

        {Object.entries(filteredNotifications).map(([key, notifs]) => (
          <TabsContent key={key} value={key} className="mt-0">
            <ScrollArea className="h-[calc(100vh-180px)]">
              <div ref={containerRef} className="p-4 space-y-2">
                {notifs.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                      <Bell className="w-10 h-10 text-white/30" />
                    </div>
                    <p className="text-white/50 text-lg">No notifications</p>
                    <p className="text-white/30 text-sm mt-1">
                      {key === 'unread' 
                        ? "You're all caught up!" 
                        : key === 'mentions'
                        ? "No mentions yet"
                        : key === 'likes'
                        ? "No likes yet"
                        : "Check back later for updates"}
                    </p>
                  </div>
                ) : (
                  notifs.map((notification) => {
                    const Icon = notificationIcons[notification.type] || Bell;
                    const colorClass = notificationColors[notification.type] || 'text-white/50 bg-white/5';

                    return (
                      <div
                        key={notification.id}
                        onClick={() => markNotificationAsRead(notification.id)}
                        className={`
                          group flex items-start gap-3 p-4 rounded-xl cursor-pointer
                          transition-all duration-200
                          ${notification.read 
                            ? 'bg-white/5 hover:bg-white/10' 
                            : 'bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20'
                          }
                        `}
                      >
                        {/* User Avatar */}
                        <div className="relative">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={notification.user?.avatar} />
                            <AvatarFallback className="bg-purple-500/20 text-purple-300">
                              {notification.user?.username?.[0]?.toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          {/* Notification Type Icon */}
                          <div className={`
                            absolute -bottom-1 -right-1 w-6 h-6 rounded-full 
                            flex items-center justify-center
                            ${colorClass}
                          `}>
                            <Icon className="w-3 h-3" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <p className="text-white">
                            <span className="font-semibold">{notification.user?.username}</span>{' '}
                            <span className="text-white/70">{notification.message}</span>
                          </p>
                          <p className="text-sm text-white/50 mt-1">
                            {new Date(notification.createdAt).toLocaleDateString()}
                          </p>
                          {notification.preview && (
                            <p className="text-sm text-white/60 mt-2 line-clamp-2 bg-white/5 p-2 rounded-lg">
                              {notification.preview}
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {!notification.read && (
                            <div className="w-2 h-2 rounded-full bg-purple-500 mr-2" />
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-white/50 hover:text-red-400 hover:bg-red-500/10"
                            onClick={(e) => {
                              e.stopPropagation();
                              clearNotification(notification.id);
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
