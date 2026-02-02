import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Lock, 
  Shield, 
  Moon, 
  Globe, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  Camera,
  Mail,
  Smartphone,
  Eye,
  EyeOff,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { gsap } from 'gsap';

export function Settings() {
  const { currentUser, logout, setActiveTab } = useStore();
  const [activeSection, setActiveSection] = useState<'main' | 'account' | 'privacy' | 'notifications' | 'appearance'>('main');
  const [showPassword, setShowPassword] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  // Settings state
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    emailNotifications: true,
    pushNotifications: true,
    messagePreview: true,
    readReceipts: true,
    onlineStatus: true,
    privateAccount: false,
    twoFactor: false,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.settings-item', {
        x: -20,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'expo.out',
      });
    }, settingsRef);

    return () => ctx.revert();
  }, [activeSection]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  const mainMenuItems = [
    { icon: User, label: 'Account', section: 'account' as const, description: 'Personal information' },
    { icon: Lock, label: 'Privacy & Security', section: 'privacy' as const, description: 'Password, 2FA' },
    { icon: Bell, label: 'Notifications', section: 'notifications' as const, description: 'Push, email alerts' },
    { icon: Moon, label: 'Appearance', section: 'appearance' as const, description: 'Dark mode, theme' },
  ];

  if (activeSection === 'main') {
    return (
      <div ref={settingsRef} className="max-w-2xl mx-auto py-6 px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => setActiveTab('profile')}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
        </div>

        {/* Profile Preview */}
        <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 mb-6 border border-white/5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="w-20 h-20">
                <AvatarImage src={currentUser?.avatar} />
                <AvatarFallback className="bg-[#b14aed] text-white text-2xl">
                  {currentUser?.username?.[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#b14aed] rounded-full flex items-center justify-center">
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">{currentUser?.username}</h2>
              <p className="text-white/50">{currentUser?.email}</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-2">
          {mainMenuItems.map((item) => (
            <button
              key={item.section}
              className="settings-item w-full flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl hover:bg-white/5 transition-colors border border-white/5"
              onClick={() => setActiveSection(item.section)}
            >
              <div className="w-12 h-12 bg-[#b14aed]/20 rounded-xl flex items-center justify-center">
                <item.icon className="w-6 h-6 text-[#b14aed]" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-white">{item.label}</p>
                <p className="text-sm text-white/50">{item.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/30" />
            </button>
          ))}
        </div>

        <Separator className="my-6 bg-white/5" />

        {/* Other Options */}
        <div className="space-y-2">
          <button className="settings-item w-full flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl hover:bg-white/5 transition-colors border border-white/5">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <Globe className="w-6 h-6 text-green-500" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-white">Language</p>
              <p className="text-sm text-white/50">English (US)</p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/30" />
          </button>

          <button className="settings-item w-full flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl hover:bg-white/5 transition-colors border border-white/5">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-blue-500" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-white">Help & Support</p>
              <p className="text-sm text-white/50">FAQs, contact us</p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/30" />
          </button>
        </div>

        <Separator className="my-6 bg-white/5" />

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="settings-item w-full flex items-center gap-4 p-4 bg-red-500/10 rounded-xl hover:bg-red-500/20 transition-colors border border-red-500/20"
        >
          <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
            <LogOut className="w-6 h-6 text-red-500" />
          </div>
          <div className="flex-1 text-left">
            <p className="font-medium text-red-400">Log Out</p>
          </div>
        </button>

        {/* Version */}
        <p className="text-center text-white/30 text-sm mt-8">ConnectX v1.0.0</p>
      </div>
    );
  }

  // Account Settings
  if (activeSection === 'account') {
    return (
      <div ref={settingsRef} className="max-w-2xl mx-auto py-6 px-4">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => setActiveSection('main')}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Account</h1>
        </div>

        <div className="space-y-6">
          {/* Personal Info */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
            <div className="space-y-4">
              <div>
                <Label className="text-white/70">Username</Label>
                <Input 
                  defaultValue={currentUser?.username} 
                  className="mt-1 bg-white/5 border-white/10 text-white"
                />
              </div>
              <div>
                <Label className="text-white/70">Email</Label>
                <div className="flex gap-2">
                  <Input 
                    defaultValue={currentUser?.email} 
                    className="mt-1 bg-white/5 border-white/10 text-white"
                  />
                  <Button variant="outline" className="mt-1 border-white/20 text-white">
                    <Mail className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div>
                <Label className="text-white/70">Bio</Label>
                <Input 
                  defaultValue={currentUser?.bio} 
                  placeholder="Add a bio"
                  className="mt-1 bg-white/5 border-white/10 text-white"
                />
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Phone Number</h3>
            <div className="flex gap-2">
              <Input 
                placeholder="+1 (555) 000-0000" 
                className="bg-white/5 border-white/10 text-white"
              />
              <Button variant="outline" className="border-white/20 text-white">
                <Smartphone className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Button 
            className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf]"
            onClick={handleSave}
          >
            <Check className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    );
  }

  // Privacy Settings
  if (activeSection === 'privacy') {
    return (
      <div ref={settingsRef} className="max-w-2xl mx-auto py-6 px-4">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => setActiveSection('main')}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Privacy & Security</h1>
        </div>

        <div className="space-y-6">
          {/* Password */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Change Password</h3>
            <div className="space-y-4">
              <div className="relative">
                <Input 
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Current password" 
                  className="bg-white/5 border-white/10 text-white pr-10"
                />
                <button 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <Input 
                type="password"
                placeholder="New password" 
                className="bg-white/5 border-white/10 text-white"
              />
              <Input 
                type="password"
                placeholder="Confirm new password" 
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </div>

          {/* Privacy Options */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Privacy</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Private Account</p>
                  <p className="text-sm text-white/50">Only approved followers can see your posts</p>
                </div>
                <Switch 
                  checked={settings.privateAccount}
                  onCheckedChange={(v) => setSettings({...settings, privateAccount: v})}
                />
              </div>
              <Separator className="bg-white/5" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Online Status</p>
                  <p className="text-sm text-white/50">Show when you're active</p>
                </div>
                <Switch 
                  checked={settings.onlineStatus}
                  onCheckedChange={(v) => setSettings({...settings, onlineStatus: v})}
                />
              </div>
            </div>
          </div>

          {/* 2FA */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="font-medium text-white">Two-Factor Authentication</p>
                  <p className="text-sm text-white/50">Add extra security</p>
                </div>
              </div>
              <Switch 
                checked={settings.twoFactor}
                onCheckedChange={(v) => setSettings({...settings, twoFactor: v})}
              />
            </div>
          </div>

          <Button 
            className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf]"
            onClick={handleSave}
          >
            <Check className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    );
  }

  // Notifications Settings
  if (activeSection === 'notifications') {
    return (
      <div ref={settingsRef} className="max-w-2xl mx-auto py-6 px-4">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => setActiveSection('main')}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
        </div>

        <div className="space-y-6">
          {/* Push Notifications */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Push Notifications</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Enable Notifications</p>
                  <p className="text-sm text-white/50">Receive push notifications</p>
                </div>
                <Switch 
                  checked={settings.pushNotifications}
                  onCheckedChange={(v) => setSettings({...settings, pushNotifications: v})}
                />
              </div>
              <Separator className="bg-white/5" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Message Preview</p>
                  <p className="text-sm text-white/50">Show message content in notifications</p>
                </div>
                <Switch 
                  checked={settings.messagePreview}
                  onCheckedChange={(v) => setSettings({...settings, messagePreview: v})}
                />
              </div>
            </div>
          </div>

          {/* Email Notifications */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Email Notifications</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Email Updates</p>
                  <p className="text-sm text-white/50">Receive updates via email</p>
                </div>
                <Switch 
                  checked={settings.emailNotifications}
                  onCheckedChange={(v) => setSettings({...settings, emailNotifications: v})}
                />
              </div>
            </div>
          </div>

          {/* Activity */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Likes</p>
                  <p className="text-sm text-white/50">When someone likes your post</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-white/5" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Comments</p>
                  <p className="text-sm text-white/50">When someone comments</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-white/5" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">New Followers</p>
                  <p className="text-sm text-white/50">When someone follows you</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-white/5" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Messages</p>
                  <p className="text-sm text-white/50">When you receive a message</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          <Button 
            className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf]"
            onClick={handleSave}
          >
            <Check className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    );
  }

  // Appearance Settings
  if (activeSection === 'appearance') {
    return (
      <div ref={settingsRef} className="max-w-2xl mx-auto py-6 px-4">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => setActiveSection('main')}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Appearance</h1>
        </div>

        <div className="space-y-6">
          {/* Theme */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Theme</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 bg-[#0a0a0a] border-2 border-[#b14aed] rounded-xl">
                <div className="w-full h-20 bg-[#0a0a0a] rounded-lg mb-2" />
                <p className="text-white font-medium">Dark</p>
              </button>
              <button className="p-4 bg-white/5 border border-white/10 rounded-xl opacity-50">
                <div className="w-full h-20 bg-gray-100 rounded-lg mb-2" />
                <p className="text-white/50 font-medium">Light</p>
              </button>
            </div>
          </div>

          {/* Accent Color */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Accent Color</h3>
            <div className="flex gap-4">
              {['#b14aed', '#ff6b6b', '#4ecdc4', '#ffe66d', '#1a535c'].map((color) => (
                <button
                  key={color}
                  className={`w-12 h-12 rounded-full border-2 ${
                    color === '#b14aed' ? 'border-white' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Font Size */}
          <div className="settings-item bg-[#1a1a1a] rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Font Size</h3>
            <div className="flex items-center gap-4">
              <span className="text-white/50 text-sm">A</span>
              <div className="flex-1 h-2 bg-white/10 rounded-full">
                <div className="w-1/2 h-full bg-[#b14aed] rounded-full" />
              </div>
              <span className="text-white text-xl">A</span>
            </div>
          </div>

          <Button 
            className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf]"
            onClick={handleSave}
          >
            <Check className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
