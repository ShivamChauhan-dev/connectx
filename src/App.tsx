import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { Sidebar } from '@/components/Sidebar';
import { MobileFooterNav } from '@/components/MobileFooterNav';
import { CreateButton } from '@/components/CreateButton';
import { SearchModal } from '@/components/SearchModal';
import { Feed } from '@/pages/Feed';
import { Reels } from '@/pages/Reels';
import { Chat } from '@/pages/Chat';
import { Profile } from '@/pages/Profile';
import { Explore } from '@/pages/Explore';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { Settings } from '@/pages/Settings';
import { Notifications } from '@/pages/Notifications';
import { HelpCenter } from '@/pages/HelpCenter';
import { StoriesBar } from '@/components/stories/StoriesBar';
import { CreatePostModal } from '@/components/feed/CreatePostModal';
import { CreateStoryModal } from '@/components/stories/CreateStoryModal';
import { CreateReelModal } from '@/components/reels/CreateReelModal';
import { PaymentModal } from '@/components/payments/PaymentModal';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const {
    isAuthenticated,
    activeTab,
    setActiveTab
  } = useStore();

  useEffect(() => {
    // Set document title
    document.title = 'ConnectX - Social Chat Platform';
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0a0a0a]">
        {activeTab === 'register' ? (
          <Register onSwitchToLogin={() => setActiveTab('feed')} />
        ) : (
          <Login onSwitchToRegister={() => setActiveTab('register')} />
        )}
        <Toaster />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Sidebar - Desktop Only */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col transition-all duration-300 lg:ml-64">
        {/* Navbar - Desktop Hidden (Instagram style) */}
        {/* Mobile Header */}
        <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center justify-between px-4 h-14">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#b14aed] to-[#7b2cbf] flex items-center justify-center">
                <span className="text-lg font-bold text-white">C</span>
              </div>
              <span className="text-lg font-bold text-white">Connect<span className="text-[#b14aed]">X</span></span>
            </div>
            <button
              className="p-2"
              onClick={() => {
                const event = new CustomEvent('openSearch');
                window.dispatchEvent(event);
              }}
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 pt-14 lg:pt-8 pb-20 lg:pb-0">
          {/* Stories Bar - Only show on Feed */}
          {activeTab === 'feed' && <StoriesBar />}

          {/* Page Content */}
          <div className="max-w-4xl mx-auto px-4 lg:px-8">
            {activeTab === 'feed' && <Feed />}
            {activeTab === 'reels' && <Reels />}
            {activeTab === 'chat' && <Chat />}
            {activeTab === 'profile' && <Profile />}
            {activeTab === 'explore' && <Explore />}
            {activeTab === 'settings' && <Settings />}
            {activeTab === 'notifications' && <Notifications />}
            {activeTab === 'help' && <HelpCenter />}
          </div>
        </main>
      </div>

      {/* Mobile Footer Navigation */}
      <MobileFooterNav />

      {/* Floating Create Button - Mobile */}
      <CreateButton />

      {/* Search Modal */}
      <SearchModal />

      {/* Modals */}
      <CreatePostModal />
      <CreateStoryModal />
      <CreateReelModal />
      <PaymentModal />

      {/* Toast notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
          },
        }}
      />
    </div>
  );
}

export default App;
