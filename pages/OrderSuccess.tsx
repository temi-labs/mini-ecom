
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, MapPin, Calendar } from 'lucide-react';

const OrderSuccess: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 space-y-12">
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <Check size={40} strokeWidth={3} />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Thank you for your order</h1>
          <p className="text-gray-500">Your order <span className="font-bold text-blue-600">#SOHO-8921</span> has been confirmed.</p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 flex items-center space-x-6 text-left">
          <div className="w-24 h-32 bg-white rounded overflow-hidden">
            <img src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="font-bold">Striped Shirt Dress</h3>
            <p className="text-xs text-gray-500">Size: M | Qty: 1</p>
            <p className="font-bold mt-2">$120.00</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 text-left border-t border-gray-100 pt-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400">
              <Calendar size={14} />
              <span>Estimated Arrival</span>
            </div>
            <div>
              <p className="font-bold text-lg">Oct 12 - Oct 14</p>
              <p className="text-xs text-gray-500">Standard Shipping (3-5 Business Days)</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400">
              <MapPin size={14} />
              <span>Shipping To</span>
            </div>
            <div>
              <p className="font-bold text-lg">Jane Doe</p>
              <p className="text-xs text-gray-500 leading-relaxed">
                123 Fashion Ave<br />
                New York, NY 10012<br />
                United States
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 pt-8">
          <button 
            onClick={() => navigate('/tracking/SOHO-8921')}
            className="w-full bg-blue-600 text-white font-bold py-5 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center space-x-3 shadow-lg shadow-blue-200"
          >
            <span>Track Order</span>
            <ArrowRight size={20} />
          </button>
          
          <button 
            onClick={() => navigate('/')}
            className="text-sm text-gray-400 font-medium hover:text-black transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
