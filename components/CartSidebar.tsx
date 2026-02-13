
import React from 'react';
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';
import { useNavigate, Link } from 'react-router-dom';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: string, size: string) => void;
  onUpdateQuantity: (id: string, size: string, delta: number) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cart, onRemove, onUpdateQuantity }) => {
  const navigate = useNavigate();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Sidebar Content */}
      <div className="relative w-full max-w-md bg-white dark:bg-soho-dark h-full flex flex-col shadow-2xl animate-slide-in-right">
        <div className="p-6 md:p-8 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-sm font-bold uppercase tracking-widest dark:text-white">Your Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-full transition-colors dark:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
              <div className="p-8 bg-gray-50 dark:bg-gray-900 rounded-full text-gray-400">
                <ShoppingBag size={48} strokeWidth={1} />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-bold dark:text-white">Your cart is empty</p>
                <p className="text-sm text-gray-500 max-w-[200px] mx-auto">Looks like you haven't added anything to your bag yet.</p>
              </div>
              <Link 
                to="/category/Explore" 
                onClick={onClose}
                className="bg-black dark:bg-soho-accent text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center space-x-3 shadow-xl shadow-black/10 hover:scale-105 transition-all"
              >
                <span>Shop New Arrivals</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex space-x-6 group">
                <div className="w-24 h-32 bg-gray-50 dark:bg-gray-900 overflow-hidden rounded-2xl">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-bold dark:text-white">{item.name}</h3>
                      <button 
                        onClick={() => onRemove(item.id, item.selectedSize)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      <span>Size: {item.selectedSize}</span>
                      <span>Color: {item.selectedColor}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center bg-gray-50 dark:bg-gray-900 rounded-xl p-1">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.selectedSize, -1)}
                        className="p-1 hover:text-black dark:hover:text-white transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 text-[10px] font-bold dark:text-white">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.selectedSize, 1)}
                        className="p-1 hover:text-black dark:hover:text-white transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="text-sm font-bold dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-8 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium">Subtotal</span>
                <span className="font-bold dark:text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400 font-medium uppercase tracking-widest">Shipping</span>
                <span className="text-gray-400 uppercase tracking-widest">Free</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end pt-4">
              <span className="text-lg font-bold dark:text-white">Total</span>
              <span className="text-3xl font-bold dark:text-white">${subtotal.toFixed(2)}</span>
            </div>

            <button 
              onClick={() => {
                onClose();
                navigate('/checkout');
              }}
              className="w-full bg-black dark:bg-soho-accent text-white text-xs font-bold uppercase tracking-[0.2em] py-5 rounded-2xl hover:scale-[1.02] transition-all transform shadow-2xl shadow-black/10"
            >
              Checkout Now
            </button>
          </div>
        )}
      </div>
      <style>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
};

export default CartSidebar;
