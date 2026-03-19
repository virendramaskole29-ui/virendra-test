import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, CheckCircle2, QrCode, Banknote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'qr'>('cod');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Collect form data
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const customer = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      address: formData.get('address'),
      city: formData.get('city'),
      postalCode: formData.get('postalCode'),
    };

    try {
      // Send to server API
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          items: cart,
          total: cartTotal,
          paymentMethod
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          clearCart();
          navigate('/');
        }, 3000);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Failed to process order. Please check your connection.");
    }
  };

  if (isSuccess) {
    return (
      <div className="pt-40 pb-20 text-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md mx-auto"
        >
          <div className="h-20 w-20 bg-ayur-green text-white rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Order Successful!</h2>
          <p className="text-stone-500 mb-8">
            Thank you for your purchase. Your Ayurvedic wellness journey begins now. We've sent a confirmation email to your inbox.
          </p>
          <p className="text-sm text-stone-400">Redirecting to home...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-stone-900 mb-12">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Shipping Info */}
              <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
                <h3 className="text-xl font-serif font-bold text-stone-900 mb-6 flex items-center">
                  <Truck className="h-5 w-5 mr-3 text-ayur-green" />
                  Shipping Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700">First Name</label>
                    <input required name="firstName" type="text" className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-ayur-green" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700">Last Name</label>
                    <input required name="lastName" type="text" className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-ayur-green" />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-stone-700">Address</label>
                    <input required name="address" type="text" className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-ayur-green" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700">City</label>
                    <input required name="city" type="text" className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-ayur-green" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700">Postal Code</label>
                    <input required name="postalCode" type="text" className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-ayur-green" />
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
                <h3 className="text-xl font-serif font-bold text-stone-900 mb-6 flex items-center">
                  <ShieldCheck className="h-5 w-5 mr-3 text-ayur-green" />
                  Payment Method
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-center p-4 rounded-2xl border-2 transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-ayur-green bg-ayur-green/5'
                        : 'border-stone-100 hover:border-stone-200'
                    }`}
                  >
                    <div className={`p-3 rounded-full mr-4 ${paymentMethod === 'cod' ? 'bg-ayur-green text-white' : 'bg-stone-100 text-stone-400'}`}>
                      <Banknote className="h-6 w-6" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-stone-900">Cash on Delivery</p>
                      <p className="text-xs text-stone-500">Pay when you receive</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('qr')}
                    className={`flex items-center p-4 rounded-2xl border-2 transition-all ${
                      paymentMethod === 'qr'
                        ? 'border-ayur-green bg-ayur-green/5'
                        : 'border-stone-100 hover:border-stone-200'
                    }`}
                  >
                    <div className={`p-3 rounded-full mr-4 ${paymentMethod === 'qr' ? 'bg-ayur-green text-white' : 'bg-stone-100 text-stone-400'}`}>
                      <QrCode className="h-6 w-6" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-stone-900">Scan QR Code</p>
                      <p className="text-xs text-stone-500">Pay via UPI or Wallet</p>
                    </div>
                  </button>
                </div>

                <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100">
                  {paymentMethod === 'cod' ? (
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-ayur-green/10 rounded-full">
                        <CheckCircle2 className="h-5 w-5 text-ayur-green" />
                      </div>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        You have selected <strong>Cash on Delivery</strong>. Please keep the exact amount of <strong>${cartTotal.toFixed(2)}</strong> ready when our delivery partner arrives.
                      </p>
                    </div>
                  ) : (
                    <div className="text-center space-y-4">
                      <p className="text-sm font-bold text-stone-900">Scan to pay with any UPI App</p>
                      <div className="bg-white p-4 inline-block rounded-2xl shadow-sm border border-stone-100">
                        <img 
                          src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ChanchalAyurvedicPayment" 
                          alt="Payment QR Code"
                          className="w-40 h-40 mx-auto"
                        />
                      </div>
                      <p className="text-xs text-stone-500">Scan this QR code to complete your payment of <strong>${cartTotal.toFixed(2)}</strong></p>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-ayur-green hover:bg-ayur-dark text-white font-bold rounded-full transition-all shadow-xl flex items-center justify-center space-x-3"
              >
                <ShieldCheck className="h-5 w-5" />
                <span>{paymentMethod === 'cod' ? 'Place Order' : 'I have Paid, Place Order'}</span>
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100 sticky top-32">
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-6">Your Order</h3>
              <div className="space-y-4 mb-8 max-h-60 overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="h-12 w-12 rounded-lg overflow-hidden bg-white">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-stone-900 line-clamp-1">{item.name}</p>
                        <p className="text-stone-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold text-stone-700">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-stone-200 space-y-2">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span className="text-ayur-green">Free</span>
                </div>
                <div className="pt-4 flex justify-between text-xl font-bold text-stone-900">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Checkout;
