
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, User, Volume2, Sun, Moon, Settings, X, Menu } from 'lucide-react';

interface HeaderProps {
  onOpenCart: () => void;
  cartCount: number;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCart, cartCount, isDarkMode, toggleDarkMode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const isCheckout = location.pathname === '/checkout';

  const NavLinks = () => (
    <>
      {['Man', 'Women', 'Children', 'Explore'].map(cat => (
        <Link 
          key={cat} 
          to={`/category/${cat}`} 
          onClick={() => setIsMenuOpen(false)}
          className={`hover:text-gray-500 dark:hover:text-white transition-colors uppercase tracking-widest text-xs font-bold ${location.pathname.includes(cat) ? 'text-soho-accent' : ''}`}
        >
          {cat}
        </Link>
      ))}
    </>
  );

  if (isCheckout) {
    return (
      <header className="border-b border-gray-100 dark:border-gray-800 py-6 px-4 md:px-12 bg-white dark:bg-soho-dark sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-2xl font-bold tracking-tighter dark:text-white">SOHO</Link>
          </div>
          <div className="flex items-center text-[10px] uppercase tracking-widest font-semibold text-gray-500">
            <Settings size={14} className="mr-2" />
            Secure Checkout
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="py-6 md:py-8 px-4 md:px-12 bg-white dark:bg-soho-dark border-b border-transparent dark:border-gray-800 transition-colors sticky top-0 z-[60] backdrop-blur-md bg-white/90 dark:bg-soho-dark/90">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between relative">
        
        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-gray-800 dark:text-gray-300 p-2"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="flex-1 flex items-center justify-center lg:justify-start lg:space-x-12">
          <Link to="/" className="text-2xl font-bold tracking-tighter dark:text-white">SOHO</Link>
          <nav className="hidden lg:flex items-center space-x-10 text-sm font-medium text-gray-900 dark:text-gray-300">
            <NavLinks />
          </nav>
        </div>

        <div className="flex items-center space-x-3 md:space-x-6">
          <div className="hidden md:flex items-center space-x-4 text-gray-800 dark:text-gray-300">
            <Volume2 size={20} className="cursor-pointer hover:text-black dark:hover:text-white" />
            <button onClick={toggleDarkMode} className="focus:outline-none hover:text-black dark:hover:text-white">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
          
          <div className="flex items-center space-x-4 md:space-x-6 border-l border-gray-100 dark:border-gray-800 pl-4 md:pl-6">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-gray-800 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
            >
              <Search size={20} />
            </button>
            <Link to="/profile" className="text-gray-800 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">
              <User size={20} />
            </Link>
            <button 
              onClick={onOpenCart}
              className="text-gray-800 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors relative"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black dark:bg-soho-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Overlay */}
        {isSearchOpen && (
          <div className="absolute top-full left-0 w-full mt-4 z-[70] animate-in slide-in-from-top-4 duration-300">
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-2xl shadow-2xl">
              <div className="flex items-center justify-between">
                <input 
                  autoFocus
                  type="text" 
                  placeholder="What are you looking for?" 
                  className="w-full bg-transparent text-xl font-light py-2 outline-none dark:text-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                     if(e.key === 'Enter') {
                       setIsSearchOpen(false);
                       navigate(`/category/Explore?q=${searchQuery}`);
                     }
                  }}
                />
                <button onClick={() => setIsSearchOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                  <X size={20} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu Drawer */}
        {isMenuOpen && (
          <div className="fixed inset-0 top-[72px] bg-white dark:bg-soho-dark z-[55] lg:hidden animate-in fade-in slide-in-from-left duration-300 p-8 flex flex-col space-y-8">
            <NavLinks />
            <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex items-center space-x-6">
              <button onClick={toggleDarkMode} className="flex items-center space-x-3 text-sm font-bold uppercase tracking-widest text-gray-500">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
