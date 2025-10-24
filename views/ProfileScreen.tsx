import React from 'react';
import { 
    MenuIcon, EditIcon, LocationPinIcon, CreditCardIcon, BoxIcon, 
    SettingsIcon, ShieldIcon, LogoutIcon, ChevronRightIcon 
} from '../components/icons';

const ProfileListItem: React.FC<{ Icon: React.ElementType, label: string, onClick?: () => void }> = ({ Icon, label, onClick }) => (
    <button onClick={onClick} className="w-full flex items-center justify-between p-4 bg-white rounded-lg mb-3 transition-colors hover:bg-gray-50">
        <div className="flex items-center">
            <Icon className="w-5 h-5 text-gray-500 mr-4"/>
            <span className="font-medium text-gray-700">{label}</span>
        </div>
        <ChevronRightIcon className="w-5 h-5 text-gray-400" />
    </button>
);

interface ProfileScreenProps {
    onTrackOrder: () => void;
    onMenuClick: () => void;
    onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onTrackOrder, onMenuClick, onLogout }) => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="p-4">
         <header className="flex justify-between items-center">
            <button className="p-2" onClick={onMenuClick}>
                <MenuIcon className="w-6 h-6 text-gray-700" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Profile</h1>
            <button className="p-2">
                <EditIcon className="w-6 h-6 text-gray-700" />
            </button>
        </header>
      </div>
      
      <div className="flex flex-col items-center p-4 pt-0">
        <div className="relative mb-4">
            <img src="https://i.imgur.com/rMVm242.jpg" alt="User" className="w-24 h-24 rounded-full border-4 border-white shadow-md" />
        </div>
        
        <div className="w-full bg-green-600 text-white rounded-xl flex justify-around p-4 mb-4">
            <div className="text-center">
                <p className="text-2xl font-bold">138</p>
                <p className="text-sm opacity-90">Favorites</p>
            </div>
            <div className="text-center">
                <p className="text-2xl font-bold">56</p>
                <p className="text-sm opacity-90">Orders</p>
            </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800">Karim Hossain</h2>
        <p className="text-gray-500 flex items-center gap-1">
            <LocationPinIcon className="w-4 h-4" />
            Satkhira
        </p>
      </div>

      <div className="p-4 bg-gray-50">
        <ProfileListItem Icon={LocationPinIcon} label="Shipping Address" />
        <ProfileListItem Icon={CreditCardIcon} label="Payment Settings" />
        <ProfileListItem Icon={BoxIcon} label="Order History" onClick={onTrackOrder} />
        <ProfileListItem Icon={SettingsIcon} label="Settings" />
        <ProfileListItem Icon={ShieldIcon} label="Privacy Policy" />
        <ProfileListItem Icon={LogoutIcon} label="Logout" onClick={onLogout} />
      </div>
    </div>
  );
};

export default ProfileScreen;