import React, { useState } from 'react';
import { ArrowLeftIcon, BookmarkIcon, StarIcon, PlusIcon, MinusIcon, LocationPinIcon, UserIcon } from '../components/icons';

interface HireWorkerScreenProps {
  onBack: () => void;
}

const InputField: React.FC<{ Icon: React.ElementType, placeholder: string }> = ({ Icon, placeholder }) => (
    <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
            type="text"
            placeholder={placeholder}
            className="w-full bg-white pl-11 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
    </div>
);

const HireWorkerScreen: React.FC<HireWorkerScreenProps> = ({ onBack }) => {
    const [quantity, setQuantity] = useState(1);
    const [isBookmarked, setIsBookmarked] = useState(false);

    return (
        <div className="max-w-md mx-auto min-h-screen bg-gray-50 flex flex-col">
            <header className="relative h-60">
                <img src="https://i.imgur.com/Am5z7oM.jpg" alt="Hire Worker" className="w-full h-full object-cover" />
                 <div className="absolute top-6 left-4 right-4 flex justify-between items-center">
                    <button onClick={onBack} className="bg-white/70 backdrop-blur-sm rounded-full p-2.5 shadow-sm">
                        <ArrowLeftIcon className="w-6 h-6 text-gray-800" />
                    </button>
                    <button onClick={() => setIsBookmarked(!isBookmarked)} className="bg-white/70 backdrop-blur-sm rounded-full p-2.5 shadow-sm">
                        <BookmarkIcon filled={isBookmarked} className={`w-6 h-6 transition-colors ${isBookmarked ? 'text-green-600 stroke-green-600' : 'text-gray-400 stroke-gray-400'}`} />
                    </button>
                </div>
            </header>

            <main className="flex-grow p-5 space-y-4 bg-gray-50 rounded-t-2xl -mt-5 relative z-10">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Hire Worker</h1>
                        <p className="text-green-600 font-semibold text-sm mt-1">Service available</p>
                        <div className="flex items-center mt-1">
                            <StarIcon filled={true} className="w-5 h-5 text-yellow-400" />
                            <span className="ml-1.5 text-gray-700 font-semibold">4.8</span>
                            <span className="ml-1 text-gray-500">(52)</span>
                        </div>
                    </div>
                    <div className='text-right'>
                        <p className="text-2xl font-bold text-gray-900">৳400<span className="text-gray-500 font-normal text-base">/worker</span></p>
                        <div className="flex items-center gap-3 mt-2">
                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="bg-white border border-gray-200 rounded-md p-2">
                                <MinusIcon className="w-5 h-5 text-gray-700" />
                            </button>
                            <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                            <button onClick={() => setQuantity(q => q + 1)} className="bg-white border border-gray-200 rounded-md p-2">
                                <PlusIcon className="w-5 h-5 text-gray-700" />
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="font-semibold text-gray-800 mb-2 text-lg">Information</h2>
                    <div className="space-y-3">
                       <InputField Icon={LocationPinIcon} placeholder="Your location" />
                       <InputField Icon={UserIcon} placeholder="Type of work" />
                       <InputField Icon={LocationPinIcon} placeholder="Working hours" />
                    </div>
                </div>
            </main>

            <footer className="flex-shrink-0 bg-white p-4 sticky bottom-0 border-t border-gray-100">
                <button className="w-full bg-green-600 text-white font-bold py-4 px-6 rounded-full shadow-lg hover:bg-green-700 transition-all text-center">
                    Hire Now
                </button>
            </footer>
        </div>
    );
};

export default HireWorkerScreen;
