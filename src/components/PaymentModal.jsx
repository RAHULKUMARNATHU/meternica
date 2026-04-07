import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { CheckCircle, ShieldCheck, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const packages = [
  {
    id: 'essential',
    name: 'Essential Care',
    icon: CheckCircle,
    features: ['5 Home Visits', 'Basic Postnatal Care', 'Lactation Support'],
  },
  {
    id: 'premium',
    name: 'Premium Care',
    icon: Star,
    features: ['10 Home Visits', 'Advanced Recovery Care', '2 Wellness Massages'],
    recommended: true,
  },
  {
    id: 'ultimate',
    name: 'Ultimate Care',
    icon: ShieldCheck,
    features: ['15 Home Visits', '24/7 On-call Support', 'Full Nutrition Plan'],
  },
];

const PaymentModal = ({ isOpen, onClose, bookingDetails, onPaymentSuccess }) => {
  const { toast } = useToast();
  const [selectedPackage, setSelectedPackage] = useState('premium');

  const handlePayment = () => {
    const bookings = JSON.parse(localStorage.getItem('meternica_bookings') || '[]');
    const newBooking = {
      id: Date.now(),
      ...bookingDetails,
      package: selectedPackage,
      status: 'Confirmed',
      date: new Date().toISOString()
    };
    bookings.push(newBooking);
    localStorage.setItem('meternica_bookings', JSON.stringify(bookings));

    toast({
      title: "Payment Successful! 🎉",
      description: "Your care session is confirmed. Our team will be in touch shortly.",
    });

    onPaymentSuccess(selectedPackage);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl p-8">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-gradient mb-2">Choose Your Care Package</DialogTitle>
          <DialogDescription>Select the package that best suits your needs to finalize your booking.</DialogDescription>
        </DialogHeader>
        
        <div className="grid md:grid-cols-3 gap-6 my-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => setSelectedPackage(pkg.id)}
              className={cn(
                "relative border-2 rounded-xl p-6 cursor-pointer transition-all duration-300",
                selectedPackage === pkg.id ? "border-pink-400 shadow-2xl scale-105" : "border-gray-200 hover:border-pink-200"
              )}
              role="radio"
              aria-checked={selectedPackage === pkg.id}
              tabIndex="0"
              onKeyDown={(e) => e.key === 'Enter' && setSelectedPackage(pkg.id)}
            >
              {pkg.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-pink-400 text-white text-xs font-bold px-3 py-1 rounded-full">RECOMMENDED</div>
              )}
              <pkg.icon className="w-10 h-10 text-pink-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">{pkg.name}</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Button 
          onClick={handlePayment}
          className="w-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white py-6 text-lg rounded-full"
        >
          Proceed to Pay
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;