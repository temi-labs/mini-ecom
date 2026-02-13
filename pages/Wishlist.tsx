
import React from 'react';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { Product, CartItem } from '../types';

interface WishlistProps {
  onAddToCart: (item: CartItem) => void;
}

const WISHLIST_ITEMS: Product[] = [
  {
    id: 'w1',
    name: 'Cashmere Turtleneck',
    price: 185.00,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2000&auto=format&fit=crop',
    // Updated category to 'Explore' to match Product interface
    category: 'Explore',
    description: '',
    sizes: ['S', 'M', 'L'],
    colors: [{ name: 'Beige', hex: '#d2b48c' }],
    modelInfo: 'Beige • Size M'
  },
  {
    id: 'w2',
    name: 'Structured Wool Coat',
    price: 450.00,
    image: 'https://images.unsplash.com/photo-1539533377285-a92cc8672322?q=80&w=2000&auto=format&fit=crop',
    // Updated category to 'Explore' to match Product interface
    category: 'Explore',
    description: '',
    sizes: ['L'],
    colors: [{ name: 'Charcoal', hex: '#36454f' }],
    modelInfo: 'Charcoal • Size L'
  },
  {
    id: 'w3',
    name: 'Leather Chelsea Boots',
    price: 220.00,
    image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=2000&auto=format&fit=crop',
    // Updated category to 'Explore' to match Product interface
    category: 'Explore',
    description: '',
    sizes: ['42'],
    colors: [{ name: 'Black', hex: '#000000' }],
    modelInfo: 'Black • Size 42'
  },
  {
    id: 'w4',
    name: 'Silk Patterned Scarf',
    price: 85.00,
    image: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=2000&auto=format&fit=crop',
    // Updated category to 'Explore' to match Product interface
    category: 'Explore',
    description: '',
    sizes: ['One Size'],
    colors: [{ name: 'Navy/Gold', hex: '#000080' }],
    modelInfo: 'Navy/Gold • One Size'
  }
];

const Wishlist: React.FC<WishlistProps> = ({ onAddToCart }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-12">
      <div className="flex justify-between items-baseline mb-12">
        <div className="space-y-2">
          <h1 className="text-5xl font-bold tracking-tight">Your Wishlist</h1>
          <p className="text-gray-500">Keep track of your favorite styles. <span className="font-bold text-black">{WISHLIST_ITEMS.length} items</span></p>
        </div>
        <button className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-red-500 flex items-center space-x-2">
          <Trash2 size={14} />
          <span>Clear All</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {WISHLIST_ITEMS.map((item, idx) => (
          <div key={item.id} className="group space-y-6">
            <div className="aspect-[4/5] bg-gray-50 rounded-3xl overflow-hidden relative">
              <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              {idx === 0 && (
                <span className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
                  Low Stock
                </span>
              )}
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base font-bold">{item.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">{item.modelInfo}</p>
                </div>
                <p className="text-sm font-bold text-teal-600">${item.price.toFixed(2)}</p>
              </div>
              
              <button 
                onClick={() => onAddToCart({ ...item, quantity: 1, selectedSize: item.sizes[0], selectedColor: item.colors[0].name })}
                className="w-full flex items-center justify-center space-x-3 py-4 border border-gray-100 rounded-xl bg-gray-50 group-hover:bg-black group-hover:text-white transition-all font-bold text-xs uppercase tracking-widest"
              >
                <ShoppingBag size={16} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 pt-16 border-t border-gray-100 text-center space-y-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-medium italic">Your wishlist is looking good.</h2>
          <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
            Explore our new seasonal collection to find the perfect matching pieces for your saved items.
          </p>
        </div>
        
        <button className="bg-gray-900 text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-black transition-all">
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default Wishlist;
