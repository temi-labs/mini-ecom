
import React, { useState } from 'react';
import { Camera, Shield, ChevronRight, LogOut, ShoppingBag, Home, Heart, Briefcase, User as UserIcon, Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
}

interface ProfileProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, setUser, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(user);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '' });

  const handleSave = () => {
    setUser(editForm);
    setIsEditing(false);
  };

  const SidebarLink = ({ to, icon: Icon, label, active = false }: any) => (
    <Link 
      to={to} 
      className={`flex items-center justify-between px-4 py-4 rounded-xl transition-all ${active ? 'text-soho-accent bg-soho-accent/10 border-l-2 border-soho-accent' : 'text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-900'}`}
    >
      <div className="flex items-center space-x-3">
        <Icon size={18} />
        <span className="text-sm font-medium">{label}</span>
      </div>
      {active && <ChevronRight size={14} />}
    </Link>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-12 flex flex-col lg:flex-row gap-16">
      {/* Responsive Sidebar */}
      <aside className="w-full lg:w-72 space-y-12 shrink-0">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Home / Account</p>
          <h2 className="text-4xl font-serif italic text-gray-900 dark:text-white">Settings</h2>
        </div>
        
        <nav className="space-y-1">
          <SidebarLink to="/profile" icon={UserIcon} label="Personal Details" active />
          <SidebarLink to="/orders" icon={ShoppingBag} label="Order History" />
          <SidebarLink to="/wishlist" icon={Heart} label="Wishlist" />
          <SidebarLink to="/address-book" icon={Home} label="Address Book" />
          <SidebarLink to="#" icon={Briefcase} label="Payment Methods" />
          <SidebarLink to="#" icon={Shield} label="Security" />
          
          <div className="pt-12">
            <button 
              onClick={onLogout}
              className="flex items-center space-x-3 px-4 py-5 text-sm text-red-500 font-bold hover:bg-red-50 dark:hover:bg-red-900/10 w-full rounded-2xl transition-all"
            >
              <LogOut size={18} />
              <span>Sign Out</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Profile Main Content */}
      <div className="flex-1 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1 className="text-5xl font-bold tracking-tight mb-4 dark:text-white">Profile</h1>
            <p className="text-gray-500 font-serif italic text-xl">Manage your digital presence and preferences.</p>
          </div>
          <button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={`px-10 py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center space-x-2 transition-all shadow-xl ${isEditing ? 'bg-black text-white' : 'border border-gray-200 dark:border-gray-800 dark:text-white hover:border-black dark:hover:border-white'}`}
          >
            {isEditing ? <Check size={16} /> : null}
            <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
          </button>
        </div>

        {/* Avatar Section */}
        <div className="flex items-center space-x-8">
          <div className="relative group">
            <div className="w-32 h-32 rounded-[2.5rem] bg-gray-50 dark:bg-gray-900 overflow-hidden ring-4 ring-white dark:ring-soho-dark shadow-2xl">
              <img src={user.avatar} className="w-full h-full object-cover grayscale brightness-110 hover:grayscale-0 transition-all duration-700" alt="Avatar" />
            </div>
            {isEditing && (
              <button className="absolute bottom-1 right-1 p-3 bg-soho-accent text-white rounded-2xl border-4 border-white dark:border-soho-dark shadow-xl hover:scale-110 transition-transform">
                <Camera size={16} />
              </button>
            )}
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold dark:text-white">{user.name}</h3>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Standard Member</p>
          </div>
        </div>

        {/* Form Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-gray-100 dark:border-gray-800 pt-16">
          <div className="space-y-12">
            <h2 className="text-2xl font-bold dark:text-white">Information</h2>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Full Name</label>
                {isEditing ? (
                  <input 
                    type="text" 
                    value={editForm.name} 
                    onChange={e => setEditForm({...editForm, name: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none py-4 px-6 rounded-2xl outline-none focus:ring-2 ring-soho-accent dark:text-white"
                  />
                ) : (
                  <p className="text-xl font-serif italic dark:text-gray-300">{user.name}</p>
                )}
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
                {isEditing ? (
                  <input 
                    type="email" 
                    value={editForm.email} 
                    onChange={e => setEditForm({...editForm, email: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none py-4 px-6 rounded-2xl outline-none focus:ring-2 ring-soho-accent dark:text-white"
                  />
                ) : (
                  <p className="text-xl font-serif italic dark:text-gray-300">{user.email}</p>
                )}
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Phone Number</label>
                {isEditing ? (
                  <input 
                    type="tel" 
                    value={editForm.phone} 
                    onChange={e => setEditForm({...editForm, phone: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none py-4 px-6 rounded-2xl outline-none focus:ring-2 ring-soho-accent dark:text-white"
                  />
                ) : (
                  <p className="text-xl font-serif italic dark:text-gray-300">{user.phone}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <h2 className="text-2xl font-bold dark:text-white">Security</h2>
            <div className="space-y-8 p-8 bg-gray-50 dark:bg-gray-900/50 rounded-[2.5rem] border border-gray-100 dark:border-gray-800">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Change Password</label>
                  <input 
                    type="password" 
                    placeholder="Current password" 
                    className="w-full bg-white dark:bg-gray-900 border-none py-4 px-6 rounded-2xl outline-none focus:ring-2 ring-soho-accent dark:text-white text-sm"
                  />
                </div>
                <input 
                  type="password" 
                  placeholder="New password" 
                  className="w-full bg-white dark:bg-gray-900 border-none py-4 px-6 rounded-2xl outline-none focus:ring-2 ring-soho-accent dark:text-white text-sm"
                />
                <button className="w-full bg-black dark:bg-soho-accent text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
                  Update Password
                </button>
              </div>
            </div>
            
            <div className="p-8 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-[2.5rem] text-center space-y-4">
              <Shield className="mx-auto text-gray-300" size={32} />
              <div className="space-y-1">
                <p className="text-sm font-bold dark:text-white">Two-Factor Authentication</p>
                <p className="text-xs text-gray-400">Add an extra layer of security to your account.</p>
              </div>
              <button className="text-[10px] font-bold uppercase tracking-widest text-soho-accent underline">Enable Now</button>
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="flex justify-end space-x-6 pt-12 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <button onClick={() => setIsEditing(false)} className="text-sm font-bold text-gray-400 hover:text-black dark:hover:text-white transition-colors">Cancel</button>
            <button onClick={handleSave} className="bg-soho-accent text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] shadow-xl shadow-soho-accent/20">Save Profile</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
