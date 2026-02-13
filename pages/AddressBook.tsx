
import React from 'react';
// Added Heart to the imports from lucide-react
import { Plus, Home, Briefcase, Users, MoreHorizontal, Edit2, Trash2, Search, ShoppingBag, User, LogOut, Heart } from 'lucide-react';
import { Address } from '../types';

const ADDRESSES: Address[] = [
  {
    id: '1',
    type: 'HOME',
    name: 'Jane Doe',
    line1: '123 Fashion Avenue, Apt 4B',
    line2: 'Soho District',
    city: 'New York',
    state: 'NY',
    zip: '10012',
    country: 'United States',
    phone: '+1 (555) 012-3456',
    isDefault: true
  },
  {
    id: '2',
    type: 'OFFICE',
    name: 'SOHO HQ',
    line1: '456 Minimalist Blvd, Suite 200',
    line2: 'Beverly Hills',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90210',
    country: 'United States',
    phone: '+1 (310) 555-9876'
  },
  {
    id: '3',
    type: 'PARENTS',
    name: 'John & Mary Doe',
    line1: '789 Suburban Lane',
    line2: 'Greenwich',
    city: 'London',
    state: 'SE10 9NN',
    zip: '9NN',
    country: 'United Kingdom',
    phone: '+44 20 7946 0123'
  }
];

const AddressBook: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-12 flex gap-12">
      {/* Sidebar Nav */}
      <aside className="hidden lg:block w-64 space-y-8">
        <nav className="space-y-1">
          <a href="#" className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-500 hover:text-black transition-colors">
            <User size={18} />
            <span>Profile Information</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-500 hover:text-black transition-colors">
            <ShoppingBag size={18} />
            <span>My Orders</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 text-sm font-bold bg-blue-50 text-blue-600 rounded-xl transition-colors">
            <Home size={18} />
            <span>Address Book</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-500 hover:text-black transition-colors">
            <Briefcase size={18} />
            <span>Payment Methods</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-500 hover:text-black transition-colors">
            <Heart size={18} />
            <span>Wishlist</span>
          </a>
        </nav>
        
        <div className="pt-8 border-t border-gray-100">
          <button className="flex items-center space-x-3 px-4 py-3 text-sm text-red-500 font-bold hover:bg-red-50 w-full rounded-xl transition-colors">
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 space-y-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Address Book</h1>
          <p className="text-gray-500">Manage your shipping and billing locations for a faster checkout.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Add New */}
          <button className="aspect-[4/3] border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center space-y-4 group hover:border-black transition-colors">
            <div className="p-3 bg-gray-50 rounded-full group-hover:bg-gray-100">
              <Plus size={24} className="text-gray-400 group-hover:text-black" />
            </div>
            <span className="text-sm font-bold text-gray-400 group-hover:text-black">Add New Address</span>
          </button>

          {/* Existing Addresses */}
          {ADDRESSES.map(address => (
            <div key={address.id} className={`aspect-[4/3] p-8 border rounded-3xl flex flex-col justify-between relative transition-all hover:shadow-lg ${address.isDefault ? 'border-blue-500 bg-white ring-1 ring-blue-500' : 'border-gray-100 bg-white'}`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                  {address.type === 'HOME' && <Home size={14} />}
                  {address.type === 'OFFICE' && <Briefcase size={14} />}
                  {address.type === 'PARENTS' && <Users size={14} />}
                  <span>{address.type}</span>
                </div>
                {address.isDefault && (
                  <span className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">Default</span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold mb-2">{address.name}</h3>
                <div className="text-sm text-gray-500 space-y-0.5">
                  <p>{address.line1}</p>
                  {address.line2 && <p>{address.line2}</p>}
                  <p>{address.city}, {address.state} {address.zip}</p>
                  <p>{address.country}</p>
                  <p className="pt-2 font-medium text-black">{address.phone}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex space-x-6 text-sm font-bold">
                <button className="hover:text-blue-600">Edit</button>
                <button className="text-gray-400 hover:text-red-500">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AddressBook;
