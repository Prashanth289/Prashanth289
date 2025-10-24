import React from 'react';
import type { Plant } from '../types';
import { BookmarkIcon, PlusIcon } from './icons';

interface ProductCardProps {
  plant: Plant;
  onProductClick: (plant: Plant) => void;
  onToggleBookmark: (plantId: number) => void;
  onAddToCart: (plant: Plant) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ plant, onProductClick, onToggleBookmark, onAddToCart }) => {

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleBookmark(plant.id);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(plant);
  }

  return (
    <div onClick={() => onProductClick(plant)} className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden relative cursor-pointer group flex flex-col">
      <div className="relative p-2">
        <img src={plant.imageUrl} alt={plant.name} className="w-full h-32 object-contain group-hover:scale-105 transition-transform duration-300" />
         <button onClick={handleBookmarkClick} className="absolute top-2 right-2 bg-white/70 backdrop-blur-sm rounded-md p-1.5 z-10 hover:bg-white transition-all">
            <BookmarkIcon filled={plant.isBookmarked} className={`w-5 h-5 transition-colors ${plant.isBookmarked ? 'text-green-600 stroke-green-600' : 'text-gray-500 stroke-gray-500'}`} />
        </button>
      </div>
      <div className="p-3 pt-0 flex flex-col flex-grow">
        <h3 className="font-semibold text-gray-800 truncate flex-grow">{plant.name}</h3>
        <div className="flex justify-between items-center mt-2">
          <p className="font-bold text-gray-900 text-sm">
            ৳{plant.price}
            <span className="text-gray-500 font-normal">/{plant.unit}</span>
          </p>
          <button onClick={handleAddToCartClick} className="bg-green-600 text-white rounded-md p-1.5 hover:bg-green-700 transition-colors">
            <PlusIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;