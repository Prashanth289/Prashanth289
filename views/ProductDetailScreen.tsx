import React, { useState } from 'react';
import type { Plant } from '../types';
import { ArrowLeftIcon, BookmarkIcon, PlusIcon, MinusIcon, StarIcon } from '../components/icons';

interface ProductDetailScreenProps {
  plant: Plant;
  onBack: () => void;
  onToggleBookmark: () => void;
  onAddToCart: (plant: Plant, quantity: number) => void;
}

const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({ plant, onBack, onToggleBookmark, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCartClick = () => {
    if (quantity > 0) {
      onAddToCart(plant, quantity);
      onBack();
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white flex flex-col">
      <div className="relative flex-shrink-0">
        <div className="h-80 bg-gray-100 rounded-b-3xl flex items-center justify-center">
            <img src={plant.imageUrl} alt={plant.name} className="w-full h-full object-contain p-4" />
        </div>
        <div className="absolute top-6 left-4 right-4 flex justify-between items-center">
          <button onClick={onBack} className="bg-white/70 backdrop-blur-sm rounded-full p-2.5 shadow-sm">
            <ArrowLeftIcon className="w-6 h-6 text-gray-800" />
          </button>
        </div>
         <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            <span className="block w-6 h-2 bg-green-600 rounded-full"></span>
            <span className="block w-2 h-2 bg-gray-300 rounded-full"></span>
            <span className="block w-2 h-2 bg-gray-300 rounded-full"></span>
            <span className="block w-2 h-2 bg-gray-300 rounded-full"></span>
        </div>
      </div>
      
      <div className="flex-grow p-5 space-y-4">
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">{plant.name} <span className="font-medium">{plant.variant}</span></h1>
                 <div className="flex items-center mt-1">
                    <StarIcon filled={true} className="w-5 h-5 text-yellow-400" />
                    <span className="ml-1.5 text-gray-700 font-semibold">{plant.rating}</span>
                    <span className="ml-1 text-gray-500">({plant.reviews} reviews)</span>
                </div>
            </div>
             <button onClick={onToggleBookmark} className="bg-white rounded-md p-2 shadow-sm border border-gray-100 -mt-1">
                <BookmarkIcon filled={plant.isBookmarked} className={`w-6 h-6 transition-colors ${plant.isBookmarked ? 'text-green-600 stroke-green-600' : 'text-gray-400 stroke-gray-400'}`} />
            </button>
        </div>
        
        <div className="flex items-center justify-between">
            {plant.stock && <p className="text-green-600 font-semibold text-sm">Available in stock</p>}
            <div className="flex items-center gap-3">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="bg-gray-100 rounded-md p-2">
                  <MinusIcon className="w-5 h-5 text-gray-700" />
              </button>
              <span className="font-bold text-lg w-10 text-center">{quantity}{plant.unit}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="bg-gray-100 rounded-md p-2">
                  <PlusIcon className="w-5 h-5 text-gray-700" />
              </button>
            </div>
             <p className="text-2xl font-bold text-gray-900">
                ৳{plant.price}<span className="text-gray-500 font-normal text-base">/{plant.unit}</span>
            </p>
        </div>

        <div>
            <h2 className="font-semibold text-gray-800 mb-2 text-lg">Description</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
                {plant.description} 
                <a href="#" className="text-green-600 font-semibold ml-1">Read More</a>
            </p>
        </div>
        
        {plant.relatedImages && plant.relatedImages.length > 0 && (
          <div>
            <h2 className="font-semibold text-gray-800 mb-2 text-lg">Related Products</h2>
            <div className="flex space-x-3 overflow-x-auto pb-2">
                {plant.relatedImages.map((img, index) => (
                    <img key={index} src={img} alt="related product" className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="flex-shrink-0 bg-white p-4 sticky bottom-0 border-t border-gray-100">
          <button onClick={handleAddToCartClick} className="w-full bg-green-600 text-white font-bold py-4 px-6 rounded-full shadow-lg hover:bg-green-700 transition-all text-center">
              Add to cart
          </button>
      </div>
    </div>
  );
};

export default ProductDetailScreen;
