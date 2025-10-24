import React, { useState } from 'react';
import { paymentMethods } from '../data/mockData';
import { ArrowLeftIcon, CheckCircleIcon } from '../components/icons';

interface PaymentScreenProps {
    onBack: () => void;
    onPlaceOrder: () => void;
}

const PaymentScreen: React.FC<PaymentScreenProps> = ({ onBack, onPlaceOrder }) => {
    const [selectedMethod, setSelectedMethod] = useState('cod');

    return (
        <div className="max-w-md mx-auto min-h-screen bg-gray-50 flex flex-col">
            <header className="flex-shrink-0 p-4 flex items-center justify-between border-b border-gray-100">
                <button onClick={onBack} className="p-2">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Payment</h1>
                <div className="w-10 invisible"></div>
            </header>

            <main className="flex-grow p-4">
                <h2 className="font-semibold text-gray-800 mb-3">Select a payment method</h2>
                <div className="space-y-3">
                    {paymentMethods.map(method => (
                        <div 
                            key={method.id} 
                            onClick={() => setSelectedMethod(method.id)}
                            className={`bg-white rounded-lg p-4 flex items-center justify-between cursor-pointer border-2 transition-colors ${selectedMethod === method.id ? 'border-green-500' : 'border-gray-100'}`}
                        >
                            <div className="flex items-center">
                                <img src={method.iconUrl} alt={method.name} className="w-10 h-auto object-contain mr-4" />
                                <span className="font-semibold text-gray-700">{method.name}</span>
                            </div>
                            {selectedMethod === method.id && <CheckCircleIcon className="w-6 h-6 text-green-500" />}
                        </div>
                    ))}
                </div>
            </main>

            <footer className="flex-shrink-0 bg-white p-4 sticky bottom-0 border-t border-gray-100">
                <button onClick={onPlaceOrder} className="w-full bg-green-600 text-white font-bold py-4 px-6 rounded-full shadow-lg hover:bg-green-700 transition-all text-center">
                    Place order
                </button>
            </footer>
        </div>
    );
};

export default PaymentScreen;