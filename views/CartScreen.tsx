import React from 'react';
import type { CartItem } from '../types';
import { TrashIcon, MinusIcon, PlusIcon, MenuIcon } from '../components/icons';

interface CartScreenProps {
  cart: CartItem[];
  onUpdateQuantity: (plantId: number, newQuantity: number) => void;
  onRemoveItem: (plantId: number) => void;
  onCheckout: () => void;
  onMenuClick: () => void;
}

const CartItemCard: React.FC<{
  item: CartItem;
  onUpdateQuantity: (plantId: number, newQuantity: number) => void;
  onRemoveItem: (plantId: number) => void;
}> = ({ item, onUpdateQuantity, onRemoveItem }) => {
  return (
    <div className="bg-white rounded-2xl p-4 mb-4 flex items-center shadow-sm border border-gray-100">
      <img src={item.plant.imageUrl} alt={item.plant.name} className="w-20 h-20 rounded-lg object-cover mr-4" />
      <div className="flex-grow">
        <h3 className="font-semibold text-gray-800">{item.plant.name}</h3>
        <p className="font-bold text-green-700 mt-1">৳{item.plant.price.toFixed(2)}</p>
        <div className="flex items-center gap-3 mt-2">
          <button onClick={() => onUpdateQuantity(item.plant.id, item.quantity - 1)} className="bg-gray-100 rounded-full p-1">
            <MinusIcon className="w-4 h-4 text-gray-600" />
          </button>
          <span className="font-bold text-sm w-5 text-center">{item.quantity}</span>
          <button onClick={() => onUpdateQuantity(item.plant.id, item.quantity + 1)} className="bg-gray-100 rounded-full p-1">
            <PlusIcon className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>
      <button onClick={() => onRemoveItem(item.plant.id)} className="ml-4 p-2">
        <TrashIcon className="w-5 h-5 text-gray-400 hover:text-red-500" />
      </button>
    </div>
  );
};


const CartScreen: React.FC<CartScreenProps> = ({ cart, onUpdateQuantity, onRemoveItem, onCheckout, onMenuClick }) => {
  const subtotal = cart.reduce((sum, item) => sum + item.plant.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 50 : 0; // Example shipping cost
  const total = subtotal + shipping;

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 flex flex-col">
       <div className="p-4">
            <header className="flex justify-between items-center">
                <button className="p-2" onClick={onMenuClick}>
                    <MenuIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Cart</h1>
                <div className="w-10 invisible" />
            </header>
       </div>
      
      <div className="flex-grow overflow-y-auto px-4">
        {cart.length > 0 ? (
          cart.map(item => (
            <CartItemCard 
              key={item.plant.id} 
              item={item} 
              onUpdateQuantity={onUpdateQuantity}
              onRemoveItem={onRemoveItem}
            />
          ))
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500">Your cart is empty.</p>
          </div>
        )}
      </div>

      {cart.length > 0 && (
          <div className="flex-shrink-0 p-4 bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-800">৳{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium text-gray-800">৳{shipping.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-100 pt-3 mt-3 flex justify-between items-center font-bold">
                    <span className="text-lg">Total</span>
                    <span className="text-2xl text-green-700">৳{total.toFixed(2)}</span>
                </div>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full bg-green-600 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:bg-green-700 transition-transform transform hover:scale-105"
            >
                Checkout
            </button>
        </div>
      )}
    </div>
  );
};

export default CartScreen;