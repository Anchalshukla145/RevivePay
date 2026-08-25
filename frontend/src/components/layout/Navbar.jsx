import React, { useEffect, useState } from 'react';
import { Bell, Search } from 'lucide-react';

const Navbar = () => {
  const [profile, setProfile] = useState({ username: 'Anchal', businessName: 'RevivePay Merchant' });

  useEffect(() => {
    const auth = localStorage.getItem('revivepay_auth');
    if (auth) {
      setProfile(JSON.parse(auth));
    }
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-100 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left Search Bar Mockup */}
      <div className="relative w-64 hidden sm:block">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input 
          type="text" 
          placeholder="Search transactions..." 
          disabled
          className="w-full text-xs pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none cursor-not-allowed"
        />
      </div>
      <div className="sm:hidden flex items-center space-x-2">
        <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-sm">₹</div>
        <span className="font-extrabold text-sm text-brand-900">RevivePay</span>
      </div>

      {/* Right side items */}
      <div className="flex items-center space-x-4 ml-auto">
        <button className="p-2 text-slate-400 hover:text-brand-600 hover:bg-slate-50 rounded-lg transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full ring-2 ring-white" />
        </button>
        
        <div className="flex items-center space-x-3 pl-3 border-l border-slate-100">
          <div className="text-right hidden md:block text-xs">
            <h4 className="font-bold text-brand-900 capitalize">Welcome, {profile.username}</h4>
            <p className="text-[10px] text-slate-400 font-medium">Administrator</p>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop" 
            alt="Profile" 
            className="w-8 h-8 rounded-full border border-slate-200 object-cover shadow-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
