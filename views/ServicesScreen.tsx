import React from 'react';
import { services } from '../data/mockData';
import { MenuIcon, BellIcon } from '../components/icons';
import ServiceCard from '../components/ServiceCard';

interface ServicesScreenProps {
    onServiceClick: (serviceId: string) => void;
    onMenuClick: () => void;
}

const ServicesScreen: React.FC<ServicesScreenProps> = ({ onServiceClick, onMenuClick }) => {
    return (
        <div className="p-4 space-y-5">
            <header className="flex justify-between items-center">
                <button className="p-2" onClick={onMenuClick}>
                    <MenuIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Services</h1>
                <button className="relative p-2">
                    <BellIcon className="w-6 h-6 text-gray-700" />
                    <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white"></span>
                </button>
            </header>
            <div className="grid grid-cols-2 gap-4">
                {services.map(service => 
                    <ServiceCard 
                        key={service.id} 
                        service={service} 
                        onClick={() => onServiceClick(service.id)}
                    />
                )}
            </div>
        </div>
    );
}

export default ServicesScreen;