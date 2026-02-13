
import React, { useState } from 'react';
// Added ShoppingBag to the imports from lucide-react
import { Share2, Heart, ChevronLeft, Star, MessageSquare, CheckCircle, ShoppingBag } from 'lucide-react';
import { Product, CartItem, Review } from '../types';
import Breadcrumbs from '../components/Breadcrumbs';

const PRODUCT_MOCK: Product = {
  id: '1',
  name: 'Striped shirt dress',
  category: 'Women',
  price: 129.00,
  image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop',
  description: 'A masterpiece of minimalism. This striped shirt dress blends traditional tailoring with contemporary silhouettes. Crafted from 100% organic cotton, it offers breathability and a structural flow that moves with you. Perfect for summer afternoons and urban explorations.',
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Sage', hex: '#9CAF88' }
  ],
  ref: '7682/256',
  modelInfo: 'Model is 177cm and wearing size S',
  reviews: [
    { id: '1', user: 'Eleanor P.', rating: 5, comment: 'The fabric quality is outstanding. It has a beautiful weight to it that makes it hang perfectly.', date: 'Oct 12, 2023' },
    { id: '2', user: 'Julian R.', rating: 4, comment: 'Runs slightly large, but the oversized look is very on-trend. Color is true to photo.', date: 'Sep 28, 2023' }
  ]
};

interface ProductDetailProps {
  onAddToCart: (item: CartItem) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('S');
  const [selectedColor, setSelectedColor] = useState('White');
  const [activeTab, setActiveTab] = useState<'info' | 'reviews'>('info');

  const handleAdd = () => {
    onAddToCart({
      ...PRODUCT_MOCK,
      quantity: 1,
      selectedSize,
      selectedColor
    });
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 md:px-12 py-12">
      <Breadcrumbs />
      
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Left: Info */}
        <div className="w-full lg:w-1/4 space-y-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400">
               <span>{PRODUCT_MOCK.category}</span>
               <div className="w-1 h-1 rounded-full bg-gray-200" />
               <span className="text-soho-accent">New Collection</span>
            </div>
            <h1 className="text-6xl font-bold tracking-tight leading-none dark:text-white">{PRODUCT_MOCK.name}</h1>
            <p className="text-gray-500 text-sm leading-relaxed dark:text-gray-400">
              {PRODUCT_MOCK.description}
            </p>
          </div>

          <div className="flex items-center space-x-6">
             <div className="flex items-center space-x-1 text-yellow-400">
               <Star size={16} fill="currentColor" />
               <Star size={16} fill="currentColor" />
               <Star size={16} fill="currentColor" />
               <Star size={16} fill="currentColor" />
               <Star size={16} />
               <span className="text-xs font-bold text-gray-400 ml-2">4.8 (24)</span>
             </div>
             <button onClick={() => setActiveTab('reviews')} className="text-xs font-bold underline hover:text-soho-accent dark:text-gray-300">Read Reviews</button>
          </div>

          <div className="flex items-center space-x-6 text-sm font-bold dark:text-gray-300">
            <button className="flex items-center space-x-2 hover:text-soho-accent">
              <Share2 size={18} />
              <span>Share</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-red-500">
              <Heart size={18} />
              <span>1.2K</span>
            </button>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-[2.5rem] space-y-4">
             <div className="flex items-center space-x-3 text-soho-accent">
                <CheckCircle size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">Sustainability Promise</span>
             </div>
             <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed italic font-serif">
               "This piece is produced using 40% less water than conventional manufacturing processes."
             </p>
          </div>
        </div>

        {/* Center: Hero Image */}
        <div className="w-full lg:w-1/2 relative">
          <div className="bg-[#f0f0f0] dark:bg-gray-900 rounded-[4rem] overflow-hidden aspect-[4/5] relative">
            <img 
              src={PRODUCT_MOCK.image} 
              alt={PRODUCT_MOCK.name} 
              className="w-full h-full object-cover"
            />
            
            <div className="absolute bottom-12 left-12 bg-white/60 dark:bg-black/60 backdrop-blur-2xl p-8 rounded-[2.5rem] max-w-xs border border-white/20 shadow-2xl">
              <h4 className="text-sm font-bold mb-2 dark:text-white">Style Notes</h4>
              <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed font-serif italic">
                Pair with our Signature Leather Loafers and a minimal gold necklace for an effortless evening look.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="w-full lg:w-1/4 space-y-10">
          <div className="bg-gray-50 dark:bg-gray-900 p-10 rounded-[3rem] space-y-10">
            <div className="flex justify-between items-end">
               <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Total Price</span>
               <span className="text-4xl font-bold dark:text-white">${PRODUCT_MOCK.price.toFixed(2)}</span>
            </div>

            <div className="space-y-6">
              <span className="block text-[10px] uppercase tracking-widest font-bold text-gray-400">Colour Palette</span>
              <div className="flex space-x-4">
                {PRODUCT_MOCK.colors.map(color => (
                  <button 
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-10 h-10 rounded-full border-2 transition-all shadow-sm ${selectedColor === color.name ? 'border-black dark:border-white scale-110' : 'border-transparent'}`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Select Size</span>
                <button className="text-[10px] font-bold underline text-gray-400">Guide</button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {PRODUCT_MOCK.sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 text-[10px] font-bold transition-all border rounded-2xl ${selectedSize === size ? 'bg-black text-white border-black shadow-lg' : 'bg-white dark:bg-gray-800 text-black dark:text-white border-transparent hover:border-black'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={handleAdd}
            className="w-full bg-black dark:bg-soho-accent text-white py-8 rounded-[2.5rem] font-bold uppercase tracking-[0.3em] text-sm shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-4"
          >
            <ShoppingBag size={20} />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-32 max-w-4xl mx-auto space-y-16">
         <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-8">
            <h2 className="text-4xl font-bold tracking-tight dark:text-white">Customer Feedback</h2>
            <button className="bg-gray-50 dark:bg-gray-900 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all dark:text-gray-300">Write a Review</button>
         </div>

         <div className="space-y-12">
            {PRODUCT_MOCK.reviews?.map(review => (
               <div key={review.id} className="space-y-4 bg-white dark:bg-transparent p-8 rounded-3xl border border-transparent hover:border-gray-100 dark:hover:border-gray-800 transition-all">
                  <div className="flex justify-between items-start">
                     <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center font-bold text-gray-400">
                           {review.user[0]}
                        </div>
                        <div>
                           <h4 className="font-bold dark:text-white">{review.user}</h4>
                           <div className="flex items-center text-yellow-400 mt-1">
                              {[...Array(review.rating)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                           </div>
                        </div>
                     </div>
                     <span className="text-[10px] uppercase font-bold text-gray-400">{review.date}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-serif text-lg">"{review.comment}"</p>
                  <div className="flex items-center space-x-2 text-[10px] text-green-600 font-bold uppercase tracking-widest pt-2">
                     <CheckCircle size={12} />
                     <span>Verified Purchase</span>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default ProductDetail;
