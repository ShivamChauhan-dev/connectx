import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { DollarSign, Send, Check, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { gsap } from 'gsap';

export function PaymentModal() {
  const { currentUser, users, sendPayment } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [receiverId, setReceiverId] = useState<string>('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = (e: CustomEvent) => {
      if (e.detail?.receiverId) {
        setReceiverId(e.detail.receiverId);
      }
      setIsOpen(true);
    };
    window.addEventListener('openPaymentModal', handleOpen as EventListener);
    return () => window.removeEventListener('openPaymentModal', handleOpen as EventListener);
  }, []);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      gsap.from(modalRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 0.3,
        ease: 'back.out(1.7)',
      });
    }
  }, [isOpen]);

  const handleSend = async () => {
    setError('');
    
    if (!receiverId) {
      setError('Please select a recipient');
      return;
    }
    
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setIsSending(true);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const payment = sendPayment(receiverId, numAmount, message);
    
    if (payment) {
      setIsSuccess(true);
      setTimeout(() => {
        handleClose();
      }, 2000);
    } else {
      setError('Payment failed. Please try again.');
    }
    
    setIsSending(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setReceiverId('');
    setAmount('');
    setMessage('');
    setIsSuccess(false);
    setError('');
  };

  const receiver = users.find(u => u.id === receiverId);

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent 
        ref={modalRef}
        className="bg-[#1a1a1a] border-white/10 text-white max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-[#b14aed]" />
            Send Money
          </DialogTitle>
        </DialogHeader>

        {isSuccess ? (
          <div className="py-8 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Payment Sent!</h3>
            <p className="text-white/60">${amount} sent to {receiver?.username}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Recipient Selection */}
            {!receiverId ? (
              <div>
                <label className="text-sm text-white/60 mb-2 block">Select Recipient</label>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {users
                    .filter(u => u.id !== currentUser?.id)
                    .map(user => (
                      <div
                        key={user.id}
                        className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors"
                        onClick={() => setReceiverId(user.id)}
                      >
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback className="bg-[#b14aed] text-white">
                            {user.username[0]?.toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-white">{user.username}</p>
                          <p className="text-xs text-white/50">{user.isOnline ? 'Online' : 'Offline'}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={receiver?.avatar} />
                  <AvatarFallback className="bg-[#b14aed] text-white">
                    {receiver?.username[0]?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-white">{receiver?.username}</p>
                  <p className="text-xs text-white/50">Sending money to</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white/60 hover:text-white"
                  onClick={() => setReceiverId('')}
                >
                  Change
                </Button>
              </div>
            )}

            {/* Amount Input */}
            <div>
              <label className="text-sm text-white/60 mb-2 block">Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-white/40">$</span>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-10 py-6 text-2xl bg-white/5 border-white/10 text-white placeholder:text-white/30"
                  min="0.01"
                  step="0.01"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="text-sm text-white/60 mb-2 block">Message (Optional)</label>
              <Textarea
                placeholder="Add a note..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}

            {/* Send Button */}
            <Button
              className="w-full bg-gradient-to-r from-[#b14aed] to-[#7b2cbf] text-white py-6"
              onClick={handleSend}
              disabled={!receiverId || !amount || isSending}
            >
              {isSending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send ${amount || '0.00'}
                </>
              )}
            </Button>

            <p className="text-xs text-white/40 text-center">
              Secure payment powered by ConnectX Pay
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
