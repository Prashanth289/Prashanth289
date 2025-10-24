import React, { useState } from 'react';
import type { Order, OrderStatus } from '../types';
import { ArrowLeftIcon, CheckCircleIcon } from '../components/icons';

interface TrackOrderScreenProps {
    order: Order;
    onBack: () => void;
}

const StatusItem: React.FC<{ status: OrderStatus, date: string, isCompleted: boolean, isLast: boolean }> = ({ status, date, isCompleted, isLast }) => (
    <div className="flex">
        <div className="flex flex-col items-center mr-4">
            <div>
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${isCompleted ? 'bg-green-500' : 'bg-gray-300'}`}>
                    <CheckCircleIcon className="w-5 h-5 text-white" />
                </div>
            </div>
            {!isLast && <div className={`w-px h-full ${isCompleted ? 'bg-green-500' : 'bg-gray-300'}`}></div>}
        </div>
        <div className="pb-8">
            <p className={`font-semibold ${isCompleted ? 'text-gray-800' : 'text-gray-500'}`}>{status}</p>
            <p className="text-sm text-gray-500">{date}</p>
        </div>
    </div>
);


const TrackOrderScreen: React.FC<TrackOrderScreenProps> = ({ order, onBack }) => {
    const [activeTab, setActiveTab] = useState('Active order');
    const allStatuses: OrderStatus[] = ['Order Confirmed', 'Packed', 'Shipped', 'Delivery'];

    return (
        <div className="max-w-md mx-auto min-h-screen bg-white">
            <header className="sticky top-0 bg-white/80 backdrop-blur-sm z-10 p-4 flex items-center justify-between border-b border-gray-100">
                <button onClick={onBack} className="p-2">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Track Order</h1>
                <div className="w-10 invisible"></div>
            </header>

            <main className="p-4">
                <div className="flex justify-center bg-gray-100 rounded-lg p-1 mb-6">
                    {['Active order', 'Past order'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`w-1/2 py-2 text-sm font-semibold rounded-md transition-all duration-300 ${activeTab === tab ? 'bg-green-600 text-white' : 'text-gray-600'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {activeTab === 'Active order' ? (
                    <div className="bg-white rounded-lg p-4">
                        <p className="text-gray-600 text-sm mb-4">Please check your order status to get the item delevered to your home.</p>
                        <div className="flex justify-between items-center mb-6">
                             <div>
                                <p className="text-gray-500 text-xs">Estimated Delivery</p>
                                <p className="font-bold text-gray-800">{order.estimatedDelivery}</p>
                            </div>
                            <div>
                                <p className="text-gray-500 text-xs">Order Number</p>
                                <p className="font-bold text-gray-800">{order.id}</p>
                            </div>
                        </div>

                        <div>
                            {allStatuses.map((status, index) => (
                                <StatusItem 
                                    key={status} 
                                    status={status}
                                    date={`Sun, Feb ${12 + index}, 2023`}
                                    isCompleted={order.status.includes(status)}
                                    isLast={index === allStatuses.length - 1}
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                     <div className="text-center py-20">
                        <p className="text-gray-500">You have no past orders.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default TrackOrderScreen;