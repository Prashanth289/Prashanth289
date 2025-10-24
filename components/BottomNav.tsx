
import React from 'react';
import type { View } from '../types';
import { HomeIcon, ServiceIcon, ShoppingCartIcon, UserIcon } from './icons';

interface BottomNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const NavItem: React.FC<{
  view: View;
  label: string;
  Icon: React.ElementType;
  activeView: View;
  setActiveView: (view: View) => void;
}> = ({ view, label, Icon, activeView, setActiveView }) => {
  const isActive = activeView === view;
  return (
    <button onClick={() => setActiveView(view)} className="flex flex-col items-center gap-1 text-xs transition-colors w-16">
      <Icon isActive={isActive} />
      <span className={`mt-1 ${isActive ? 'text-green-600 font-semibold' : 'text-gray-500'}`}>{label}</span>
      {isActive && <div className="w-2 h-2 bg-green-600 rounded-full mt-1"></div>}
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] rounded-t-3xl p-3">
      <div className="flex justify-around items-start">
        <NavItem view="home" label="Home" Icon={HomeIcon} activeView={activeView} setActiveView={setActiveView} />
        <NavItem view="service" label="Service" Icon={ServiceIcon} activeView={activeView} setActiveView={setActiveView} />
        <NavItem view="cart" label="Cart" Icon={ShoppingCartIcon} activeView={activeView} setActiveView={setActiveView} />
        <NavItem view="profile" label="Profile" Icon={UserIcon} activeView={activeView} setActiveView={setActiveView} />
      </div>
    </div>
  );
};

export default BottomNav;