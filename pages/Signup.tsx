
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Lock, User, AlertCircle } from 'lucide-react';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }
    navigate('/profile');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-24">
      <div className="bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-800 space-y-10">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter dark:text-white">Join SOHO</h1>
          <p className="text-gray-500 text-sm">Experience the future of fashion.</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center space-x-3 text-xs font-bold uppercase tracking-wider">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-black py-4 pl-12 pr-6 rounded-2xl outline-none transition-all dark:text-white"
                  placeholder="Eleanor Penelope"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-black py-4 pl-12 pr-6 rounded-2xl outline-none transition-all dark:text-white"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="password" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-black py-4 pl-12 pr-6 rounded-2xl outline-none transition-all dark:text-white"
                  placeholder="Min 8 characters"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-black dark:bg-soho-accent text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:scale-[1.02] transition-all flex items-center justify-center space-x-3 shadow-xl shadow-black/10"
          >
            <span>Create Account</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="text-[10px] text-center text-gray-400 leading-relaxed">
          By clicking "Create Account", you agree to our <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>.
        </p>

        <div className="text-center pt-6 border-t border-gray-100 dark:border-gray-800">
          <p className="text-sm text-gray-500">Already have an account?</p>
          <Link to="/login" className="text-sm font-bold text-black dark:text-white underline mt-1 block">Log In Instead</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
