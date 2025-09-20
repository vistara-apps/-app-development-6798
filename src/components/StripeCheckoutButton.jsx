import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function StripeCheckoutButton({ 
  amount = '$0.001', 
  description = 'Payment', 
  buttonText = 'Pay Now',
  className = ''
}) {
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    try {
      setLoading(true);
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (paid) {
    return (
      <div className={`inline-flex items-center space-x-2 px-6 py-3 bg-green-100 text-green-800 rounded-lg border border-green-200 ${className}`}>
        <span className="text-lg">✅</span>
        <span className="font-medium">Payment Successful!</span>
      </div>
    );
  }

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className={`inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {loading ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          <span>Processing...</span>
        </>
      ) : (
        <>
          <CreditCard className="w-4 h-4" />
          <span>{buttonText}</span>
          <span className="text-sm opacity-90">({amount})</span>
        </>
      )}
    </button>
  );
}