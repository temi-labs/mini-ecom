
import React, { useState, useMemo } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, ShoppingBag, Eye, Star, Search, X } from 'lucide-react';
import { Product, CartItem } from '../types';
import Breadcrumbs from '../components/Breadcrumbs';
import QuickView from '../components/QuickView';

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Striped shirt dress',
    category: 'Women',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop',
    description: 'Minimalist striped dress for the summer season.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [{ name: 'Blue', hex: '#0000FF' }],
    reviews: [{ id: '1', user: 'Sarah', rating: 5, comment: 'Love it!', date: 'Oct 2023' }]
  },
  {
    id: '2',
    name: 'Oversized Blazer',
    category: 'Women',
    price: 189.00,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop',
    description: 'Tailored oversized blazer in wool blend.',
    sizes: ['S', 'M', 'L'],
    colors: [{ name: 'Beige', hex: '#d2b48c' }]
  },
  {
    id: '3',
    name: 'Classic White Shirt',
    category: 'Man',
    price: 79.00,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop',
    description: 'Crisp white cotton shirt for everyday wear.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ name: 'White', hex: '#FFFFFF' }]
  },
  {
    id: '4',
    name: 'Denim Jacket',
    category: 'Man',
    price: 110.00,
    image: 'https://images.unsplash.com/photo-1516257984877-a03aae3ac081?q=80&w=600&auto=format&fit=crop',
    description: 'Rugged denim jacket with vintage wash.',
    sizes: ['M', 'L', 'XL'],
    colors: [{ name: 'Blue', hex: '#4169E1' }]
  },
  {
    id: '5',
    name: 'Mini Crew Sweater',
    category: 'Children',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1519706332590-c675b757114b?q=80&w=600&auto=format&fit=crop',
    description: 'Soft knit sweater for kids.',
    sizes: ['4Y', '6Y', '8Y'],
    colors: [{ name: 'Yellow', hex: '#FFD700' }]
  },
  {
    id: '6',
    name: 'Canvas Sneakers',
    category: 'Explore',
    price: 95.00,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
    description: 'Sustainable canvas footwear.',
    sizes: ['38', '40', '42'],
    colors: [{ name: 'Red', hex: '#FF0000' }]
  },
  {
    id: '7',
    name: 'Cashmere Scarf',
    category: 'Explore',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=600',
    description: 'Soft hand-woven cashmere.',
    sizes: ['OS'],
    colors: [{ name: 'Grey', hex: '#808080' }]
  }
];

interface ProductListProps {
  onAddToCart: (item: CartItem) => void;
}

const ProductList: React.FC<ProductListProps> = ({ onAddToCart }) => {
  const { categoryId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';
  
  const [sortBy, setSortBy] = useState('Newest');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    let result = MOCK_PRODUCTS;
    if (categoryId && categoryId !== 'Explore') {
      result = result.filter(p => p.category === categoryId);
    }
    if (query) {
      result = result.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
    }
    
    if (sortBy === 'Price: Low to High') return [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'Price: High to Low') return [...result].sort((a, b) => b.price - a.price);
    
    return result;
  }, [categoryId, sortBy, query]);

  return (
    <div className="max-w-[1600px] mx-auto px-4 md:px-12 py-12">
      <Breadcrumbs />
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-16">
        <div className="space-y-6 flex-1">
          <div className="flex items-center space-x-3">
             <h1 className="text-5xl md:text-7xl font-bold tracking-tight dark:text-white">
               {query ? `Search` : categoryId}
             </h1>
             {query && (
               <button 
                onClick={() => setSearchParams({})}
                className="bg-gray-100 dark:bg-gray-900 p-2 rounded-full hover:bg-black hover:text-white transition-all dark:text-gray-300"
               >
                 <X size={16} />
               </button>
             )}
          </div>
          {query && <p className="text-xl font-serif italic text-gray-400">Showing results for "{query}"</p>}
          {!query && <p className="text-gray-500 font-serif italic max-w-xl text-lg">Curated essentials for the intentional wardrobe. Quality without compromise.</p>}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Active Category Filter UI */}
          <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-900 p-1 rounded-2xl">
            {['Man', 'Women', 'Children', 'Explore'].map(cat => (
              <Link 
                key={cat}
                to={`/category/${cat}`}
                className={`px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${categoryId === cat ? 'bg-white dark:bg-gray-800 dark:text-white shadow-sm' : 'text-gray-400 hover:text-black dark:hover:text-white'}`}
              >
                {cat}
              </Link>
            ))}
          </div>

          <div className="relative group flex-1 md:flex-none">
            <button className="w-full md:w-auto flex items-center justify-between space-x-8 px-8 py-4 border border-gray-100 dark:border-gray-800 rounded-[1.2rem] bg-white dark:bg-gray-900 text-[10px] font-bold uppercase tracking-widest hover:border-black dark:hover:border-white transition-all dark:text-gray-300">
              <span>{sortBy}</span>
              <ChevronDown size={14} />
            </button>
            <div className="absolute top-full right-0 mt-3 w-56 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 overflow-hidden ring-1 ring-black/5">
              {['Newest', 'Popularity', 'Price: Low to High', 'Price: High to Low'].map(opt => (
                <button 
                  key={opt}
                  onClick={() => setSortBy(opt)}
                  className={`w-full text-left px-8 py-5 text-[10px] font-bold uppercase tracking-widest transition-colors ${sortBy === opt ? 'bg-gray-50 dark:bg-gray-800 text-soho-accent' : 'hover:bg-gray-50 dark:hover:bg-gray-800 dark:text-gray-400 dark:hover:text-white'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group space-y-8">
            <div className="aspect-[3/4] bg-gray-50 dark:bg-gray-900 rounded-[3.5rem] overflow-hidden relative shadow-sm group-hover:shadow-2xl transition-all duration-700">
              <Link to={`/product/${product.id}`}>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
              </Link>
              
              <div className="absolute top-8 left-8 flex flex-col space-y-3 translate-x-[-120%] group-hover:translate-x-0 transition-transform duration-500">
                 <button 
                  onClick={() => setQuickViewProduct(product)}
                  className="p-5 bg-white/90 dark:bg-black/80 backdrop-blur-xl rounded-2xl shadow-xl hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all dark:text-white"
                 >
                   <Eye size={20} />
                 </button>
              </div>

              <div className="absolute bottom-8 left-8 right-8 translate-y-[150%] group-hover:translate-y-0 transition-transform duration-700">
                <button 
                  onClick={() => onAddToCart({...product, quantity: 1, selectedColor: product.colors[0].name, selectedSize: product.sizes[0]})}
                  className="w-full bg-white/90 dark:bg-black/80 backdrop-blur-xl text-black dark:text-white py-5 rounded-[1.5rem] font-bold uppercase tracking-[0.2em] text-[10px] shadow-2xl flex items-center justify-center space-x-3 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
                >
                  <ShoppingBag size={14} />
                  <span>Quick Add</span>
                </button>
              </div>
            </div>

            <div className="space-y-3 px-2">
              <div className="flex justify-between items-start">
                <Link to={`/product/${product.id}`} className="block">
                  <h3 className="text-xl font-bold hover:text-soho-accent transition-colors dark:text-white">{product.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{product.category}</p>
                    <div className="w-1 h-1 rounded-full bg-gray-200" />
                    <div className="flex items-center text-yellow-400">
                      <Star size={10} fill="currentColor" />
                      <span className="text-[10px] font-bold text-gray-400 ml-1">4.9</span>
                    </div>
                  </div>
                </Link>
                <p className="text-2xl font-bold dark:text-white">${product.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-48 space-y-12">
          <div className="bg-gray-100 dark:bg-gray-900 w-32 h-32 rounded-full flex items-center justify-center mx-auto text-gray-300">
            <Search size={48} />
          </div>
          <div className="space-y-4">
             <h2 className="text-4xl font-bold dark:text-white tracking-tight">Nothing matched your search</h2>
             <p className="text-gray-500 text-lg">Try searching for broader terms or explore our curated collections.</p>
          </div>
          <button 
            onClick={() => {
              setSearchParams({});
              setSortBy('Newest');
            }} 
            className="bg-black dark:bg-soho-accent text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-all"
          >
            Reset Filters
          </button>
        </div>
      )}

      {quickViewProduct && (
        <QuickView 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)} 
          onAddToCart={onAddToCart}
        />
      )}
    </div>
  );
};

export default ProductList;
