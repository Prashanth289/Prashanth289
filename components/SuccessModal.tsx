import React from 'react';
import { CheckCircleIcon, XIcon } from './icons';

interface SuccessModalProps {
    title: string;
    message: string;
    buttonText: string;
    secondaryButtonText?: string;
    onClose: () => void;
    onPrimaryAction?: () => void;
    onSecondaryAction?: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ 
    title, message, buttonText, secondaryButtonText, onClose, onPrimaryAction, onSecondaryAction 
}) => {
    return (
        <div className="fixed inset-0 max-w-md mx-auto bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
            <div className="bg-white rounded-2xl p-6 text-center w-full relative animate-scale-in">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    <XIcon className="w-6 h-6" />
                </button>
                <div className="mx-auto bg-green-600 rounded-full h-16 w-16 flex items-center justify-center mb-4">
                    <CheckCircleIcon className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
                <p className="text-gray-500 mb-6">{message}</p>
                
                <div className="space-y-3">
                    <button 
                        onClick={onPrimaryAction || onClose}
                        className="w-full bg-green-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-green-700 transition-colors"
                    >
                        {buttonText}
                    </button>
                    {secondaryButtonText && (
                         <button 
                            onClick={onSecondaryAction || onClose}
                            className="w-full text-gray-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            {secondaryButtonText}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SuccessModal;
