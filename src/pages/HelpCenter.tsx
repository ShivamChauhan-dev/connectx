import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  ChevronRight, 
  MessageCircle, 
  Mail, 
  Phone,
  BookOpen,
  Shield,
  CreditCard,
  User,
  Flag,
  HelpCircle,
  FileText,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const helpCategories = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: BookOpen,
    color: 'text-blue-400 bg-blue-500/10',
    articles: [
      { id: '1', title: 'How to create an account', views: 12500 },
      { id: '2', title: 'Setting up your profile', views: 8900 },
      { id: '3', title: 'Finding friends to follow', views: 7600 },
      { id: '4', title: 'Understanding your feed', views: 6500 },
    ],
  },
  {
    id: 'account',
    title: 'Account & Privacy',
    icon: User,
    color: 'text-green-400 bg-green-500/10',
    articles: [
      { id: '5', title: 'How to change your password', views: 15200 },
      { id: '6', title: 'Managing privacy settings', views: 11300 },
      { id: '7', title: 'Two-factor authentication', views: 9800 },
      { id: '8', title: 'Deleting your account', views: 7200 },
    ],
  },
  {
    id: 'posts',
    title: 'Posts & Content',
    icon: FileText,
    color: 'text-purple-400 bg-purple-500/10',
    articles: [
      { id: '9', title: 'Creating your first post', views: 18900 },
      { id: '10', title: 'Uploading photos and videos', views: 14500 },
      { id: '11', title: 'Using hashtags effectively', views: 11200 },
      { id: '12', title: 'Editing or deleting posts', views: 9800 },
    ],
  },
  {
    id: 'messaging',
    title: 'Messaging & Chat',
    icon: MessageCircle,
    color: 'text-pink-400 bg-pink-500/10',
    articles: [
      { id: '13', title: 'Starting a conversation', views: 13400 },
      { id: '14', title: 'Sending media in chats', views: 10800 },
      { id: '15', title: 'Group chat features', views: 8900 },
      { id: '16', title: 'Message reactions and replies', views: 7600 },
    ],
  },
  {
    id: 'payments',
    title: 'Payments & Transfers',
    icon: CreditCard,
    color: 'text-yellow-400 bg-yellow-500/10',
    articles: [
      { id: '17', title: 'Setting up payments', views: 15600 },
      { id: '18', title: 'Sending money to friends', views: 12300 },
      { id: '19', title: 'Payment security', views: 10100 },
      { id: '20', title: 'Transaction history', views: 7800 },
    ],
  },
  {
    id: 'safety',
    title: 'Safety & Security',
    icon: Shield,
    color: 'text-red-400 bg-red-500/10',
    articles: [
      { id: '21', title: 'Reporting inappropriate content', views: 16700 },
      { id: '22', title: 'Blocking users', views: 13400 },
      { id: '23', title: 'Recognizing scams', views: 11200 },
      { id: '24', title: 'Account security tips', views: 9800 },
    ],
  },
];

const faqs = [
  {
    question: 'How do I reset my password?',
    answer: 'Go to Settings > Account > Change Password. Enter your current password and your new password twice to confirm. If you forgot your password, click "Forgot Password" on the login screen.',
  },
  {
    question: 'Can I use ConnectX on multiple devices?',
    answer: 'Yes! You can log into your ConnectX account on multiple devices simultaneously. Your messages and notifications will sync across all your devices in real-time.',
  },
  {
    question: 'How do I make my account private?',
    answer: 'Go to Settings > Privacy and toggle on "Private Account". When your account is private, only approved followers can see your posts and stories.',
  },
  {
    question: 'Is my payment information secure?',
    answer: 'Absolutely. We use bank-level encryption (256-bit SSL) to protect all payment information. We never store your full card details on our servers.',
  },
  {
    question: 'How do I report a problem?',
    answer: 'You can report issues through the "Report a Problem" option in Settings, or contact our support team directly via email or chat.',
  },
  {
    question: 'What file types can I share in chat?',
    answer: 'You can share images (JPG, PNG, GIF), videos (MP4, MOV), documents (PDF, DOC, TXT), and your location. Maximum file size is 100MB.',
  },
];

const quickLinks = [
  { icon: Flag, label: 'Report a Problem', action: 'report' },
  { icon: MessageCircle, label: 'Contact Support', action: 'contact' },
  { icon: BookOpen, label: 'User Guide', action: 'guide' },
  { icon: Shield, label: 'Safety Center', action: 'safety' },
];

export function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<{ id: string; title: string; views: number } | null>(null);
  const [showContactDialog, setShowContactDialog] = useState(false);
  const [contactMethod, setContactMethod] = useState<'chat' | 'email' | 'phone'>('chat');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, []);

  const filteredCategories = helpCategories.map(cat => ({
    ...cat,
    articles: cat.articles.filter(article =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(cat => cat.articles.length > 0 || cat.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20 lg:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5">
        <div className="p-4">
          <h1 className="text-xl font-bold text-white mb-4">Help Center</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
            <Input
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/50 focus:border-purple-500"
            />
          </div>
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-140px)]">
        <div ref={containerRef} className="p-4 space-y-6">
          {/* Quick Links */}
          {!searchQuery && (
            <div className="grid grid-cols-2 gap-3">
              {quickLinks.map((link) => (
                <Button
                  key={link.action}
                  variant="outline"
                  className="h-auto py-4 px-4 bg-white/5 border-white/10 hover:bg-white/10 hover:border-purple-500/50 flex flex-col items-center gap-2"
                  onClick={() => {
                    if (link.action === 'contact') setShowContactDialog(true);
                  }}
                >
                  <link.icon className="w-6 h-6 text-purple-400" />
                  <span className="text-sm text-white">{link.label}</span>
                </Button>
              ))}
            </div>
          )}

          {/* Popular Articles */}
          {!searchQuery && (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-white">Popular Articles</h2>
              <div className="bg-white/5 rounded-xl overflow-hidden">
                {helpCategories
                  .flatMap(cat => cat.articles.map(article => ({ ...article, category: cat.title })))
                  .sort((a, b) => b.views - a.views)
                  .slice(0, 5)
                  .map((article, index, arr) => (
                    <button
                      key={article.id}
                      onClick={() => setSelectedArticle(article)}
                      className={`w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors ${
                        index !== arr.length - 1 ? 'border-b border-white/5' : ''
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate">{article.title}</p>
                        <p className="text-sm text-white/50">{article.category}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/30 flex-shrink-0" />
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* Help Categories */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-white">
              {searchQuery ? 'Search Results' : 'Browse by Topic'}
            </h2>
            <div className="space-y-3">
              {(searchQuery ? filteredCategories : helpCategories).map((category) => (
                <div key={category.id} className="bg-white/5 rounded-xl overflow-hidden">
                  <div className="flex items-center gap-3 p-4">
                    <div className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center`}>
                      <category.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-white font-semibold">{category.title}</h3>
                  </div>
                  <div className="border-t border-white/5">
                    {category.articles.map((article, index, arr) => (
                      <button
                        key={article.id}
                        onClick={() => setSelectedArticle(article)}
                        className={`w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors ${
                          index !== arr.length - 1 ? 'border-b border-white/5' : ''
                        }`}
                      >
                        <span className="text-white/80">{article.title}</span>
                        <ChevronRight className="w-4 h-4 text-white/30" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-white">Frequently Asked Questions</h2>
            <div className="space-y-2">
              {(searchQuery ? filteredFaqs : faqs).map((faq, index) => (
                <div
                  key={index}
                  className="bg-white/5 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <span className="text-white font-medium pr-4">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-white/50 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-white/50 flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-4 pb-4">
                      <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Support Card */}
          {!searchQuery && (
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl p-6 border border-purple-500/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <HelpCircle className="w-6 h-6 text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg">Still need help?</h3>
                  <p className="text-white/60 mt-1 mb-4">
                    Our support team is available 24/7 to assist you with any questions or issues.
                  </p>
                  <Button
                    onClick={() => setShowContactDialog(true)}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Contact Support
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Article Dialog */}
      <Dialog open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
        <DialogContent className="bg-[#1a1a1a] border-white/10 text-white max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">{selectedArticle?.title}</DialogTitle>
            <DialogDescription className="text-white/50">
              {selectedArticle && `${selectedArticle.views.toLocaleString()} views`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="prose prose-invert max-w-none">
              <p className="text-white/80 leading-relaxed">
                This is a comprehensive guide about {selectedArticle?.title.toLowerCase()}. 
                Here you would find detailed step-by-step instructions with screenshots and examples.
              </p>
              <h4 className="text-white font-semibold mt-4">Step 1: Getting Started</h4>
              <p className="text-white/70">
                First, navigate to the appropriate section in your account settings. 
                Look for the menu item that matches what you are trying to accomplish.
              </p>
              <h4 className="text-white font-semibold mt-4">Step 2: Configuration</h4>
              <p className="text-white/70">
                Follow the on-screen instructions carefully. Make sure to save your changes 
                before leaving the page.
              </p>
              <h4 className="text-white font-semibold mt-4">Step 3: Verification</h4>
              <p className="text-white/70">
                After making changes, verify that everything is working as expected. 
                If you encounter any issues, try refreshing the page or logging out and back in.
              </p>
            </div>
            <div className="flex items-center gap-2 pt-4 border-t border-white/10">
              <p className="text-sm text-white/50">Was this article helpful?</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="border-white/20 hover:bg-white/10">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Yes
                </Button>
                <Button variant="outline" size="sm" className="border-white/20 hover:bg-white/10">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  No
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact Dialog */}
      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
        <DialogContent className="bg-[#1a1a1a] border-white/10 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Contact Support</DialogTitle>
            <DialogDescription className="text-white/50">
              Choose how you would like to reach our support team
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            <button
              onClick={() => setContactMethod('chat')}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                contactMethod === 'chat'
                  ? 'border-purple-500 bg-purple-500/10'
                  : 'border-white/10 hover:border-white/20 bg-white/5'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-green-400" />
              </div>
              <div className="text-left flex-1">
                <p className="text-white font-medium">Live Chat</p>
                <p className="text-sm text-white/50">Average response: 2 minutes</p>
              </div>
              {contactMethod === 'chat' && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
            </button>

            <button
              onClick={() => setContactMethod('email')}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                contactMethod === 'email'
                  ? 'border-purple-500 bg-purple-500/10'
                  : 'border-white/10 hover:border-white/20 bg-white/5'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Mail className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-left flex-1">
                <p className="text-white font-medium">Email Support</p>
                <p className="text-sm text-white/50">Average response: 24 hours</p>
              </div>
              {contactMethod === 'email' && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
            </button>

            <button
              onClick={() => setContactMethod('phone')}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                contactMethod === 'phone'
                  ? 'border-purple-500 bg-purple-500/10'
                  : 'border-white/10 hover:border-white/20 bg-white/5'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Phone className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-left flex-1">
                <p className="text-white font-medium">Phone Support</p>
                <p className="text-sm text-white/50">Available 9 AM - 6 PM EST</p>
              </div>
              {contactMethod === 'phone' && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
            </button>
          </div>
          <Button 
            className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-4"
            onClick={() => {
              setShowContactDialog(false);
              // Handle contact action
            }}
          >
            {contactMethod === 'chat' && 'Start Chat'}
            {contactMethod === 'email' && 'Send Email'}
            {contactMethod === 'phone' && 'Call Now'}
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
