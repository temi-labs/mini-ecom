
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Lock, AlertCircle } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    // Success redirect
    navigate('/profile');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-24">
      <div className="bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-800 space-y-10">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter dark:text-white">Welcome back</h1>
          <p className="text-gray-500 text-sm">Log in to your SOHO account to continue.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 p-4 rounded-xl flex items-center space-x-3 text-xs font-bold uppercase tracking-wider">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-black dark:focus:border-soho-accent py-4 pl-12 pr-6 rounded-2xl outline-none transition-all dark:text-white"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Password</label>
                <button type="button" className="text-[10px] font-bold text-gray-400 hover:text-black uppercase tracking-widest">Forgot?</button>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-black dark:focus:border-soho-accent py-4 pl-12 pr-6 rounded-2xl outline-none transition-all dark:text-white"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-black dark:bg-soho-accent text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 shadow-xl shadow-black/10"
          >
            <span>Log In</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="text-center pt-6 border-t border-gray-100 dark:border-gray-800">
          <p className="text-sm text-gray-500">Don't have an account?</p>
          <Link to="/signup" className="text-sm font-bold text-black dark:text-white underline mt-1 block">Create Account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
