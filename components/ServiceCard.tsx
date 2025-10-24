import React from 'react';
import type { Service } from '../types';

interface ServiceCardProps {
    service: Service;
    onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
    return (
        <div onClick={onClick} className="relative rounded-lg overflow-hidden h-48 cursor-pointer group">
            <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-3">
                <h3 className="text-white font-semibold text-md">{service.name}</h3>
            </div>
        </div>
    );
};

export default ServiceCard;
