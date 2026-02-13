
import React from 'react';
import { useParams } from 'react-router-dom';
import { Package, Truck, Check, MapPin, Search, Plus, Minus, User, ShoppingBag } from 'lucide-react';

const Tracking: React.FC = () => {
  const { id } = useParams();

  const steps = [
    { name: 'Order Placed', time: 'October 20, 2:30 PM', desc: 'We have received your order.', status: 'completed' },
    { name: 'Processing', time: 'October 21, 10:00 AM', desc: 'Your order has been packed with care.', status: 'completed' },
    { name: 'Shipped', time: 'October 22, 4:45 PM', desc: 'Package has left the facility in Los Angeles, CA.', status: 'current' },
    { name: 'Delivered', time: 'Estimated Oct 24', desc: '', status: 'upcoming' },
  ];

  return (
    <div className="min-h-screen bg-gray-50/30">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Timeline Section */}
          <div className="w-full lg:w-1/3 space-y-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-blue-600 font-bold text-xs uppercase tracking-widest">
                <Truck size={16} />
                <span>In Transit</span>
              </div>
              <h1 className="text-5xl font-bold tracking-tight">Arriving by Friday, Oct 24</h1>
              <p className="text-gray-400">Tracking Number: <span className="text-black font-medium">{id || '1Z999AA10123456784'}</span></p>
            </div>

            <div className="space-y-0 relative">
              {/* Vertical line connector */}
              <div className="absolute left-[20px] top-8 bottom-8 w-px bg-gray-100" />
              
              {steps.map((step, i) => (
                <div key={i} className="relative pl-16 pb-12 last:pb-0">
                  <div className={`absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                    step.status === 'completed' ? 'bg-blue-600 text-white' : 
                    step.status === 'current' ? 'bg-white border-4 border-blue-600 ring-4 ring-blue-50' : 
                    'bg-gray-100 text-gray-300'
                  }`}>
                    {step.status === 'completed' ? <Check size={20} strokeWidth={3} /> : i + 1}
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className={`font-bold ${step.status === 'upcoming' ? 'text-gray-400' : 'text-black'}`}>{step.name}</h3>
                    <p className="text-xs text-gray-400">{step.time}</p>
                    {step.desc && <p className="text-sm text-gray-500 mt-2">{step.desc}</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1539533377285-a92cc8672322?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">Oversized Trench Coat</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Beige / Medium</p>
                </div>
              </div>
              <button className="text-xs font-bold text-blue-600 underline">View Details</button>
            </div>

            <div className="flex items-center space-x-8 text-xs font-bold text-gray-400 pt-8 border-t border-gray-100">
              <button className="hover:text-black">Need Help?</button>
              <div className="w-1 h-1 rounded-full bg-gray-200" />
              <button className="hover:text-black">Returns Policy</button>
            </div>
          </div>

          {/* Map Section */}
          <div className="flex-1 relative">
            <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden aspect-square lg:aspect-auto lg:h-[800px] border border-gray-100 relative group">
              {/* Mock Map Image */}
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2000&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-80 brightness-95"
                alt="Map View"
              />
              
              {/* Map Controls */}
              <div className="absolute top-8 right-8 flex flex-col space-y-2">
                <button className="p-3 bg-white rounded-xl shadow-lg hover:bg-gray-50"><Plus size={18} /></button>
                <button className="p-3 bg-white rounded-xl shadow-lg hover:bg-gray-50"><Minus size={18} /></button>
              </div>

              {/* Marker Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-4 h-4 bg-blue-600 rounded-full ring-8 ring-blue-600/20 animate-ping absolute inset-0" />
                  <div className="w-4 h-4 bg-blue-600 rounded-full ring-2 ring-white relative z-10" />
                  
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 w-48 bg-white p-3 rounded-2xl shadow-xl border border-gray-50 flex items-center space-x-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      <Truck size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Current Location</p>
                      <p className="text-xs font-bold">LOS ANGELES, CA</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Destination Card Overlay */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl border border-white shadow-2xl flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Destination</p>
                    <p className="text-sm font-bold">123 Fashion Avenue, New York, NY 10012</p>
                  </div>
                  <div className="p-3 bg-gray-50 text-gray-400 rounded-xl">
                    <MapPin size={24} />
                  </div>
                </div>
              </div>

              {/* Frame/Border overlay to match the minimal aesthetic */}
              <div className="absolute inset-0 pointer-events-none border-[30px] border-white/40 mix-blend-overlay rounded-[40px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;
