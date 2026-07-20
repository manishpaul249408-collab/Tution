import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentCheckout = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Mocking a Stripe/Razorpay payment process
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/bookings');
      }, 2000);
    }, 1500);
  };

  if (success) {
    return (
      <div className="max-w-xl mx-auto mt-20 animate-fade-in text-center bg-white p-10 rounded-3xl shadow-lg border border-green-100">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Payment Successful!</h2>
        <p className="text-gray-500 text-lg">Your class is now confirmed. Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto mt-12 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="bg-gray-900 p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/40 to-transparent mix-blend-overlay"></div>
          <h1 className="text-2xl font-bold text-white relative z-10">Complete Your Booking</h1>
          <p className="text-gray-300 mt-2 relative z-10">Mathematics with Jane Smith</p>
        </div>

        {/* Order Summary */}
        <div className="p-8 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Order Summary</h3>
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-600 font-medium">1 Hour Tutoring Session</span>
            <span className="text-gray-900 font-bold">$25.00</span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-600 font-medium">Platform Fee</span>
            <span className="text-gray-900 font-bold">$2.50</span>
          </div>
          <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between items-center">
            <span className="text-lg font-extrabold text-gray-900">Total Due</span>
            <span className="text-2xl font-extrabold text-primary">$27.50</span>
          </div>
        </div>

        {/* Payment Form */}
        <form onSubmit={handlePayment} className="p-8">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Payment Details</h3>
          
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Card Information</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="0000 0000 0000 0000"
                className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono"
                required
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <input 
                type="text" 
                placeholder="MM/YY"
                className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono"
                required
              />
            </div>
            <div>
              <input 
                type="text" 
                placeholder="CVC"
                className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-xl shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:hover:translate-y-0 flex items-center justify-center"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <span>Processing...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                <span>Pay $27.50 securely</span>
              </span>
            )}
          </button>
          
          <div className="text-center mt-4 text-xs text-gray-400 font-medium">
            Secured by Stripe / Razorpay (Mock)
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentCheckout;
