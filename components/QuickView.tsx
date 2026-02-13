
import React, { useState } from 'react';
import { X, ShoppingBag, Heart, Star } from 'lucide-react';
import { Product, CartItem } from '../types';

interface QuickViewProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

const QuickView: React.FC<QuickViewProps> = ({ product, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white dark:bg-soho-dark w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-[80vh] md:h-auto animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-3 bg-white/90 dark:bg-black/50 backdrop-blur rounded-full z-10 hover:bg-black hover:text-white transition-all dark:text-white"
        >
          <X size={20} />
        </button>

        <div className="w-full md:w-1/2 bg-gray-50 dark:bg-gray-900">
          <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
        </div>

        <div className="w-full md:w-1/2 p-10 md:p-12 space-y-10 overflow-y-auto">
          <div className="space-y-4">
             <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400">
               <span>{product.category}</span>
               <div className="w-1 h-1 rounded-full bg-gray-200" />
               <div className="flex items-center text-yellow-400">
                 <Star size={10} fill="currentColor" />
                 <span className="ml-1">4.8</span>
               </div>
             </div>
             <h2 className="text-4xl font-bold tracking-tight dark:text-white">{product.name}</h2>
             <p className="text-2xl font-bold dark:text-white">${product.price.toFixed(2)}</p>
             <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{product.description}</p>
          </div>

          <div className="space-y-8">
            <div>
              <span className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-4">Color: {selectedColor}</span>
              <div className="flex space-x-3">
                {product.colors.map(c => (
                  <button 
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === c.name ? 'border-black dark:border-white scale-110' : 'border-transparent'}`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-4">Size</span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button 
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-6 py-3 border text-xs font-bold transition-all rounded-xl ${selectedSize === s ? 'bg-black text-white border-black' : 'border-gray-100 dark:border-gray-800 dark:text-white hover:border-black dark:hover:border-white'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button 
              onClick={() => {
                onAddToCart({...product, quantity: 1, selectedSize, selectedColor});
                onClose();
              }}
              className="flex-1 bg-black dark:bg-soho-accent text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-3 hover:scale-[1.02] transition-all shadow-xl shadow-black/10"
            >
              <ShoppingBag size={18} />
              <span>Add to Bag</span>
            </button>
            <button className="p-5 border border-gray-100 dark:border-gray-800 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors dark:text-white">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickView;
