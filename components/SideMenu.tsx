import React from 'react';
import { HomeIcon, ServiceIcon, ShoppingCartIcon, UserIcon, XIcon } from './icons';
import { View } from '../types';

interface SideMenuProps {
    isOpen: boolean;
    onClose: () => void;
    onNavigate: (view: View) => void;
}

const MenuLink: React.FC<{ Icon: React.ElementType, label: string, onClick: () => void }> = ({ Icon, label, onClick }) => (
    <button onClick={onClick} className="flex items-center w-full p-4 text-left text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
        <Icon className="w-6 h-6 mr-4 text-gray-500" />
        <span className="font-semibold">{label}</span>
    </button>
);

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose, onNavigate }) => {
    const handleNavigate = (view: View) => {
        onNavigate(view);
        onClose();
    };

    return (
        <>
            <div 
                className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            ></div>
            <div className={`fixed top-0 left-0 bottom-0 w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-4 flex justify-between items-center border-b">
                    <h2 className="text-xl font-bold text-gray-800">Menu</h2>
                    <button onClick={onClose} className="p-2">
                        <XIcon className="w-6 h-6 text-gray-500" />
                    </button>
                </div>
                <nav className="p-4 space-y-2">
                    <MenuLink Icon={HomeIcon} label="Home" onClick={() => handleNavigate('home')} />
                    <MenuLink Icon={ServiceIcon} label="Services" onClick={() => handleNavigate('service')} />
                    <MenuLink Icon={ShoppingCartIcon} label="Cart" onClick={() => handleNavigate('cart')} />
                    <MenuLink Icon={UserIcon} label="Profile" onClick={() => handleNavigate('profile')} />
                </nav>
            </div>
        </>
    );
};

export default SideMenu;
