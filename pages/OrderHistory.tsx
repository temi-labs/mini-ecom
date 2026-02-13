
import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronLeft, ChevronRight, Filter } from 'lucide-react';

const OrderHistory: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-12">
      <div className="mb-12 space-y-4">
        <div className="flex items-center space-x-2 text-xs text-gray-400 uppercase tracking-widest">
          <Link to="/profile" className="hover:text-black">Account</Link>
          <span>/</span>
          <span className="text-black font-bold">Orders</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Order History</h1>
            <p className="text-gray-500">Track, return, or buy things again.</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button className="px-4 py-2 bg-white text-black text-xs font-bold rounded shadow-sm">All Orders</button>
              <button className="px-4 py-2 text-gray-500 text-xs font-bold hover:text-black">Open</button>
              <button className="px-4 py-2 text-gray-500 text-xs font-bold hover:text-black">Cancelled</button>
            </div>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Filter size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Active Order Card */}
        <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-6 md:p-8 bg-gray-50/50 flex flex-wrap justify-between items-center gap-6 border-b border-gray-100">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-2">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Order Placed</p>
                <p className="text-sm font-bold">Oct 24, 2023</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Total</p>
                <p className="text-sm font-bold">$245.00</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Ship To</p>
                <p className="text-sm font-bold text-blue-600">Sarah Chen</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Order # SH-90210</p>
              <button className="text-xs font-bold text-blue-600 hover:underline">View Invoice</button>
            </div>
          </div>

          <div className="p-8 space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 min-w-[300px]">
                <h3 className="text-lg font-bold">Arriving Tomorrow</h3>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-blue-600 rounded-full" />
                </div>
                <div className="flex items-center space-x-2 text-green-600 font-bold text-xs uppercase tracking-widest">
                  <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
                  <span>On the way</span>
                </div>
                <button className="w-full md:w-auto px-12 py-3 border border-gray-200 rounded-lg text-xs font-bold hover:bg-gray-50">
                  Track Package
                </button>
              </div>

              <div className="flex-1 flex space-x-8">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-24 bg-gray-50 rounded overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1539533377285-a92cc8672322?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">Classic Wool Blend Coat</h4>
                    <p className="text-xs text-gray-500 mt-1">Color: Beige • Size: M</p>
                    <p className="text-xs text-gray-500">Qty: 1</p>
                    <div className="flex space-x-4 mt-4">
                      <button className="text-xs font-bold text-blue-600 hover:underline">Buy again</button>
                      <button className="text-xs font-bold text-gray-400 hover:text-black">View item</button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-20 h-24 bg-gray-50 rounded overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">SOHO Signature Tee</h4>
                    <p className="text-xs text-gray-500 mt-1">Color: White • Size: M</p>
                    <p className="text-xs text-gray-500">Qty: 2</p>
                    <div className="flex space-x-4 mt-4">
                      <button className="text-xs font-bold text-blue-600 hover:underline">Buy again</button>
                      <button className="text-xs font-bold text-gray-400 hover:text-black">View item</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Older Orders (Condensed) */}
        {[
          { id: 'SH-88201', status: 'Delivered', date: 'Sep 15, 2023', price: '$189.50', items: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=200', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=200'] },
          { id: 'SH-71109', status: 'Cancelled', date: 'Aug 02, 2023', price: '$89.00', items: ['https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?q=80&w=200'] },
          { id: 'SH-65002', status: 'Delivered', date: 'July 20, 2023', price: '$312.00', items: ['https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=200', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=200'] }
        ].map(order => (
          <div key={order.id} className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-8">
              <div className="space-y-1">
                <div className={`flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold ${order.status === 'Cancelled' ? 'text-gray-400' : 'text-green-600'}`}>
                  <div className={`w-2 h-2 rounded-full ${order.status === 'Cancelled' ? 'bg-gray-400' : 'bg-green-600'}`} />
                  <span>{order.status}</span>
                </div>
                <p className="text-xs text-gray-500">{order.date}</p>
              </div>
              
              <div className="flex -space-x-4">
                {order.items.map((img, i) => (
                  <div key={i} className="w-16 h-16 rounded-xl border-4 border-white bg-gray-50 overflow-hidden shadow-sm">
                    <img src={img} className="w-full h-full object-cover" />
                  </div>
                ))}
                {order.items.length > 2 && (
                  <div className="w-16 h-16 rounded-xl border-4 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 shadow-sm">
                    +2
                  </div>
                )}
              </div>
            </div>

            <div className="text-right">
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Order # {order.id}</p>
              <p className="text-sm font-bold mb-3">{order.price}</p>
              <button className="px-6 py-2 border border-gray-200 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-gray-100 flex items-center justify-between">
        <p className="text-sm text-gray-400">Showing <span className="font-bold text-black">1</span> to <span className="font-bold text-black">4</span> of <span className="font-bold text-black">12</span> orders</p>
        <div className="flex items-center space-x-2">
          <button className="p-2 border border-gray-200 rounded hover:bg-gray-50 text-gray-400"><ChevronLeft size={16} /></button>
          <button className="w-8 h-8 flex items-center justify-center text-xs font-bold bg-blue-50 text-blue-600 rounded">1</button>
          <button className="w-8 h-8 flex items-center justify-center text-xs font-bold hover:bg-gray-50 rounded">2</button>
          <button className="w-8 h-8 flex items-center justify-center text-xs font-bold hover:bg-gray-50 rounded">3</button>
          <span className="px-2">...</span>
          <button className="p-2 border border-gray-200 rounded hover:bg-gray-50 text-gray-400"><ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
