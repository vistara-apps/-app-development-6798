import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import toast from 'react-hot-toast';
import { CreditCard, Loader2 } from 'lucide-react';

const StripeCheckoutButton = ({ 
  text = 'Buy Now', 
  amount = '29.99', 
  className = '',
  onSuccess,
  onError
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasPaid, setHasPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    if (hasPaid) return;
    
    setIsProcessing(true);
    
    try {
      await createSession(`$${amount}`);
      setHasPaid(true);
      toast.success('Payment completed successfully!');
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast.error(error.message || 'Payment failed. Please try again.');
      
      if (onError) {
        onError(error);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  if (hasPaid) {
    return (
      <button 
        className={`${className} opacity-75 cursor-not-allowed`}
        disabled
      >
        ✓ Payment Complete
      </button>
    );
  }

  return (
    <button
      onClick={handlePayment}
      disabled={isProcessing}
      className={`${className} ${
        isProcessing ? 'opacity-75 cursor-not-allowed' : ''
      } flex items-center justify-center`}
    >
      {isProcessing ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          Processing...
        </>
      ) : (
        <>
          <CreditCard className="w-4 h-4 mr-2" />
          {text} ${amount}
        </>
      )}
    </button>
  );
};

export default StripeCheckoutButton;