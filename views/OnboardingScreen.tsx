import React from 'react';

interface OnboardingScreenProps {
  onGetStarted: () => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onGetStarted }) => {
  return (
    <div className="relative h-screen max-w-md mx-auto bg-gray-100 flex flex-col">
      <div className="absolute top-0 left-0 right-0 h-3/5">
        <img 
          src="https://i.imgur.com/3Txg4Y5.jpg" 
          alt="Lush green plants" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-100 to-transparent"></div>
      </div>
      <div className="relative z-10 flex flex-col justify-end items-center text-center p-8 h-full">
        <div className="bg-gray-100 pt-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4 leading-tight">
              Enjoy Your Life with <span className="text-green-600">Plants</span>
            </h1>
            <p className="text-gray-500 mb-8 px-4">
              Grow your own garden and discover the beauty of nature.
            </p>
            <button
              onClick={onGetStarted}
              className="w-full bg-green-600 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:bg-green-700 transition-transform transform hover:scale-105"
            >
              Get Started
            </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingScreen;