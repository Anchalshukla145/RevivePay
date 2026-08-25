import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CreditCard, Activity, Settings, HelpCircle, LogOut } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/payments', label: 'Payments', icon: CreditCard },
    { path: '/recovery', label: 'Recovery Activity', icon: Activity }
  ];

  const handleLogout = () => {
    localStorage.removeItem('revivepay_auth');
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col h-screen fixed left-0 top-0 z-20">
      {/* Brand logo */}
      <div className="h-16 px-6 border-b border-slate-100 flex items-center space-x-2.5">
        <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/25">
          <span className="font-extrabold text-lg">₹</span>
        </div>
        <span className="font-bold text-xl text-brand-900 tracking-tight">RevivePay</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-brand-50 text-brand-700 font-semibold'
                  : 'text-slate-500 hover:text-brand-900 hover:bg-slate-50'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Settings / Help */}
      <div className="p-4 border-t border-slate-100 space-y-1">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'bg-brand-50 text-brand-700 font-semibold'
                : 'text-slate-500 hover:text-brand-900 hover:bg-slate-50'
            }`
          }
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </NavLink>
        
        <div className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 cursor-not-allowed">
          <HelpCircle className="w-5 h-5" />
          <span>Support Docs</span>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50/50 transition-all duration-200 text-left focus:outline-none"
        >
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
