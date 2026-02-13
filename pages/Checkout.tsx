
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Landmark, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutProps {
  cart: CartItem[];
}

const Checkout: React.FC<CheckoutProps> = ({ cart }) => {
  const navigate = useNavigate();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 10.00;
  const tax = subtotal * 0.07;
  const total = subtotal + shipping + tax;

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-12 flex flex-col lg:flex-row gap-16">
      <div className="flex-1 space-y-12">
        {/* Contact Info */}
        <section className="space-y-6">
          <div className="flex justify-between items-baseline">
            <h2 className="text-xl font-bold">Contact Information</h2>
            <p className="text-xs text-gray-500">Already have an account? <button className="text-black underline font-bold">Log in</button></p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Email Address</label>
              <input type="email" placeholder="you@example.com" className="w-full border border-gray-200 py-4 px-6 rounded focus:border-black outline-none" />
            </div>
            <label className="flex items-center space-x-3 text-xs text-gray-500">
              <input type="checkbox" className="w-4 h-4 rounded" />
              <span>Email me with news and offers</span>
            </label>
          </div>
        </section>

        {/* Shipping Address */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold">Shipping Address</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">First Name</label>
              <input type="text" className="w-full border border-gray-200 py-3 px-4 rounded" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Last Name</label>
              <input type="text" className="w-full border border-gray-200 py-3 px-4 rounded" />
            </div>
            <div className="col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Address</label>
              <input type="text" placeholder="Street address, P.O. box, company name, etc." className="w-full border border-gray-200 py-3 px-4 rounded" />
            </div>
            <div className="col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Apartment, suite, etc. (optional)</label>
              <input type="text" className="w-full border border-gray-200 py-3 px-4 rounded" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">City</label>
              <input type="text" className="w-full border border-gray-200 py-3 px-4 rounded" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Postal Code</label>
              <input type="text" className="w-full border border-gray-200 py-3 px-4 rounded" />
            </div>
          </div>
        </section>

        {/* Shipping Method */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold">Shipping Method</h2>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-6 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <input type="radio" name="shipping" defaultChecked className="w-4 h-4 text-black focus:ring-black" />
                <div>
                  <p className="text-sm font-bold">Standard Shipping</p>
                  <p className="text-xs text-gray-500">4-5 Business Days</p>
                </div>
              </div>
              <span className="text-sm font-bold">$10.00</span>
            </label>
            <label className="flex items-center justify-between p-6 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <input type="radio" name="shipping" className="w-4 h-4 text-black focus:ring-black" />
                <div>
                  <p className="text-sm font-bold">Express Shipping</p>
                  <p className="text-xs text-gray-500">1-2 Business Days</p>
                </div>
              </div>
              <span className="text-sm font-bold">$25.00</span>
            </label>
          </div>
        </section>

        {/* Payment */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold">Payment</h2>
          <p className="text-xs text-gray-500">All transactions are secure and encrypted.</p>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div 
              className={`p-6 flex items-center justify-between cursor-pointer ${paymentMethod === 'card' ? 'bg-gray-50' : 'bg-white'}`}
              onClick={() => setPaymentMethod('card')}
            >
              <div className="flex items-center space-x-4">
                <input type="radio" checked={paymentMethod === 'card'} onChange={() => {}} className="w-4 h-4" />
                <span className="text-sm font-bold">Credit Card</span>
              </div>
              <div className="flex space-x-2">
                <div className="w-8 h-5 bg-gray-200 rounded" />
                <div className="w-8 h-5 bg-gray-200 rounded" />
              </div>
            </div>
            
            {paymentMethod === 'card' && (
              <div className="p-8 border-t border-gray-200 space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Card Number</label>
                  <div className="relative">
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full border border-gray-200 py-3 px-4 rounded pr-10" />
                    <CreditCard size={16} className="absolute right-4 top-4 text-gray-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Name on Card</label>
                  <input type="text" className="w-full border border-gray-200 py-3 px-4 rounded" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Expiration (MM/YY)</label>
                    <input type="text" placeholder="MM / YY" className="w-full border border-gray-200 py-3 px-4 rounded" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Security Code</label>
                    <input type="text" placeholder="CVC" className="w-full border border-gray-200 py-3 px-4 rounded" />
                  </div>
                </div>
              </div>
            )}

            <div 
              className={`p-6 flex items-center justify-between border-t border-gray-200 cursor-pointer ${paymentMethod === 'paypal' ? 'bg-gray-50' : 'bg-white'}`}
              onClick={() => setPaymentMethod('paypal')}
            >
              <div className="flex items-center space-x-4">
                <input type="radio" checked={paymentMethod === 'paypal'} onChange={() => {}} className="w-4 h-4" />
                <span className="text-sm font-bold">PayPal</span>
              </div>
              <Landmark size={20} className="text-gray-400" />
            </div>
          </div>
        </section>
      </div>

      {/* Summary Sidebar */}
      <div className="w-full lg:w-[400px] space-y-8 bg-gray-50/50 p-8 rounded-2xl h-fit border border-gray-100">
        <h2 className="text-xl font-bold">Order Summary</h2>
        
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex space-x-4">
              <div className="w-20 h-24 bg-white rounded overflow-hidden relative">
                <img src={item.image} className="w-full h-full object-cover" />
                <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {item.quantity}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold">{item.name}</h3>
                <p className="text-xs text-gray-500 mt-1">Size: {item.selectedSize}</p>
                <p className="text-xs text-gray-500">Color: {item.selectedColor}</p>
                <p className="text-sm font-bold mt-2">${item.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex space-x-2 pt-6 border-t border-gray-200">
          <input type="text" placeholder="Gift card or discount code" className="flex-1 border border-gray-200 rounded px-4 py-2 text-sm bg-white" />
          <button className="bg-gray-200 px-6 py-2 rounded text-sm font-bold hover:bg-gray-300">Apply</button>
        </div>

        <div className="space-y-3 pt-6 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-bold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Shipping</span>
            <span className="font-bold">${shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Estimated Taxes</span>
            <span className="font-bold">${tax.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex justify-between items-baseline pt-6 border-t border-gray-200">
          <span className="text-sm text-gray-500">Total <span className="text-[10px] ml-1">USD</span></span>
          <span className="text-4xl font-bold">${total.toFixed(2)}</span>
        </div>

        <button 
          onClick={() => navigate('/order-success')}
          className="w-full bg-[#0099ab] text-white font-bold py-5 rounded-xl hover:bg-[#008291] transition-all flex items-center justify-center space-x-3"
        >
          <span>Place Order</span>
          <ArrowRight size={20} />
        </button>

        <div className="text-center pt-4">
          <button 
            onClick={() => navigate('/')}
            className="text-xs text-gray-500 underline hover:text-black"
          >
            Return to Cart
          </button>
        </div>

        <div className="flex justify-center space-x-6 pt-8 grayscale opacity-50">
          <CreditCard size={24} />
          <Landmark size={24} />
          <CreditCard size={24} />
        </div>
      </div>
    </div>
  );
};

export default Checkout;
