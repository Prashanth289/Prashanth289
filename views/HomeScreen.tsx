import React from 'react';
import type { Plant } from '../types';
import ProductCard from '../components/ProductCard';
import { SearchIcon, MenuIcon, BellIcon, FilterIcon } from '../components/icons';

interface HomeScreenProps {
  plants: Plant[];
  onProductClick: (plant: Plant) => void;
  onToggleBookmark: (plantId: number) => void;
  onAddToCart: (plant: Plant) => void;
  onMenuClick: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ plants, onProductClick, onToggleBookmark, onAddToCart, onMenuClick }) => {

  return (
    <div className="p-4 space-y-5">
      <header className="flex justify-between items-center">
        <button className="p-2" onClick={onMenuClick}>
            <MenuIcon className="w-6 h-6 text-gray-700" />
        </button>
        <div className='text-center'>
          <h1 className="text-xl font-bold text-gray-800">Hi Karim! 👋</h1>
          <p className="text-sm text-gray-500">Enjoy our services!</p>
        </div>
        <button className="relative p-2">
            <BellIcon className="w-6 h-6 text-gray-700" />
            <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white"></span>
        </button>
      </header>

      <div className="flex items-center gap-3">
        <div className="relative flex-grow">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
            type="text"
            placeholder="Search here..."
            className="w-full bg-gray-100 pl-11 pr-4 py-3 rounded-lg border-transparent focus:outline-none focus:ring-2 focus:ring-green-500"
            />
        </div>
        <button className="p-3 bg-green-600 text-white rounded-lg">
            <FilterIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="bg-green-50 text-green-900 p-4 rounded-lg flex items-center justify-between overflow-hidden">
        <div className="space-y-2">
          <p className="font-bold text-lg">Free Consultation</p>
          <p className="text-sm">Get free support from our customer service</p>
          <button className="bg-green-600 text-white font-semibold py-2 px-4 rounded-md text-sm">
            Call Now
          </button>
        </div>
        <img src="https://i.imgur.com/gJuq9h4.png" alt="Customer Service" className="w-28 -mr-4 -mb-4"/>
      </div>
      
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-gray-800">Featured Products</h2>
        <a href="#" className="text-sm font-semibold text-green-600">See All</a>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {plants.map((plant) => (
          <ProductCard 
            key={plant.id} 
            plant={plant} 
            onProductClick={onProductClick}
            onToggleBookmark={onToggleBookmark}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;