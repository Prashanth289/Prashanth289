import React from 'react';
import type { Plant } from '../types';
import { ArrowLeftIcon, SearchIcon } from '../components/icons';
import ProductCard from '../components/ProductCard';

interface ProductListScreenProps {
  category: string;
  products: Plant[];
  onBack: () => void;
  onProductClick: (plant: Plant) => void;
  onToggleBookmark: (plantId: number) => void;
  onAddToCart: (plant: Plant) => void;
}

const ProductListScreen: React.FC<ProductListScreenProps> = ({ 
    category, products, onBack, onProductClick, onToggleBookmark, onAddToCart 
}) => {
  return (
    <div className="p-4 space-y-5">
      <header className="flex justify-between items-center">
        <button onClick={onBack} className="p-2">
            <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">{category}</h1>
        <button className="p-2">
            <SearchIcon className="w-6 h-6 text-gray-700" />
        </button>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {products.map((plant) => (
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

export default ProductListScreen;
