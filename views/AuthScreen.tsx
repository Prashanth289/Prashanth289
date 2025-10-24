import React, { useState } from 'react';
import { AuthPage } from '../types';
import { 
    PhoneIcon, LockIcon, EyeIcon, EyeOffIcon, GoogleIcon, FacebookIcon, 
    ArrowLeftIcon, CheckCircleIcon, XIcon, UserIcon, LocationPinIcon, CameraIcon 
} from '../components/icons';

interface AuthScreenProps {
    page: AuthPage;
    setPage: (page: AuthPage) => void;
    onBack: () => void;
    onLogin: () => void;
    onSignup: () => void;
    onDetailsSaved: () => void;
    onPasswordReset: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ page, setPage, onBack, onLogin, onSignup, onDetailsSaved, onPasswordReset }) => {
    
    const renderPage = () => {
        switch(page) {
            case 'login': return <Login setPage={setPage} onLogin={onLogin} />;
            case 'signup': return <SignUp setPage={setPage} onSignup={onSignup} />;
            case 'forgot': return <ForgotPassword setPage={setPage} onBack={onBack} />;
            case 'otp': return <VerifyOTP setPage={setPage} onBack={onBack} />;
            case 'reset': return <ResetPassword onPasswordReset={onPasswordReset} />;
            case 'details': return <PersonalDetails onDetailsSaved={onDetailsSaved} />;
        }
    }

    return (
        <div className="max-w-md mx-auto min-h-screen bg-white p-6 flex flex-col justify-center">
            {renderPage()}
        </div>
    );
};

const InputField: React.FC<{ Icon: React.ElementType, type: string, placeholder: string }> = ({ Icon, type, placeholder }) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const isPassword = type === 'password';

    return (
        <div className="relative mb-4">
            <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
                type={isPassword ? (isPasswordVisible ? 'text' : 'password') : type}
                placeholder={placeholder}
                className="w-full bg-gray-50 pl-11 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {isPassword && (
                <button type="button" onClick={() => setIsPasswordVisible(!isPasswordVisible)} className="absolute right-4 top-1/2 -translate-y-1/2">
                    {isPasswordVisible ? <EyeOffIcon className="text-gray-400 w-5 h-5" /> : <EyeIcon className="text-gray-400 w-5 h-5" />}
                </button>
            )}
        </div>
    );
};

const SocialButton: React.FC<{ Icon: React.ElementType, label: string }> = ({ Icon, label }) => (
    <button className="flex-1 flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
        <Icon className="w-5 h-5" />
        <span className="font-semibold text-gray-700">{label}</span>
    </button>
);

const AuthHeader: React.FC<{ image: string, title: string, subtitle?: string }> = ({ image, title, subtitle }) => (
    <>
        <img src={image} alt="" className="w-48 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{title}</h1>
        {subtitle && <p className="text-gray-500 mb-8 text-center">{subtitle}</p>}
    </>
);

const Login: React.FC<{ setPage: (page: AuthPage) => void, onLogin: () => void }> = ({ setPage, onLogin }) => (
    <>
        <AuthHeader image="https://i.imgur.com/x0RkI2o.png" title="Login" />
        <form>
            <InputField Icon={PhoneIcon} type="text" placeholder="Phone number" />
            <InputField Icon={LockIcon} type="password" placeholder="Password" />
            <div className="flex justify-between items-center mb-6">
                <label className="flex items-center text-sm text-gray-600">
                    <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500" />
                    <span className="ml-2">Remember me</span>
                </label>
                <button type="button" onClick={() => setPage('forgot')} className="text-sm font-semibold text-green-600 hover:underline">
                    Forgot password?
                </button>
            </div>
            <button type="button" onClick={onLogin} className="w-full bg-green-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-green-700 transition-colors mb-6">
                Log in
            </button>
        </form>
        <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-200" />
            <span className="mx-4 text-gray-400 text-sm">Or login with</span>
            <hr className="flex-grow border-gray-200" />
        </div>
        <div className="flex gap-4 mb-8">
            <SocialButton Icon={GoogleIcon} label="Google" />
            <SocialButton Icon={FacebookIcon} label="Facebook" />
        </div>
        <p className="text-center text-gray-600">
            Don't have an account? <button onClick={() => setPage('signup')} className="font-semibold text-green-600 hover:underline">Sign up</button>
        </p>
    </>
);

const SignUp: React.FC<{ setPage: (page: AuthPage) => void, onSignup: () => void }> = ({ setPage, onSignup }) => (
    <>
        <AuthHeader image="https://i.imgur.com/uF4oVAm.png" title="Sign up" />
        <form>
            <InputField Icon={PhoneIcon} type="text" placeholder="Phone number" />
            <InputField Icon={LockIcon} type="password" placeholder="Password" />
            <InputField Icon={LockIcon} type="password" placeholder="Re enter password" />
            <button type="button" onClick={onSignup} className="w-full bg-green-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-green-700 transition-colors mt-4 mb-6">
                Sign Up
            </button>
        </form>
        <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-200" />
            <span className="mx-4 text-gray-400 text-sm">Or sign up with</span>
            <hr className="flex-grow border-gray-200" />
        </div>
        <div className="flex gap-4 mb-8">
            <SocialButton Icon={GoogleIcon} label="Google" />
            <SocialButton Icon={FacebookIcon} label="Facebook" />
        </div>
        <p className="text-center text-gray-600">
            Already have an account? <button onClick={() => setPage('login')} className="font-semibold text-green-600 hover:underline">Log in</button>
        </p>
    </>
);

const ForgotPassword: React.FC<{ setPage: (page: AuthPage) => void; onBack: () => void; }> = ({ setPage, onBack }) => (
    <>
        <button onClick={onBack} className="self-start mb-6"><ArrowLeftIcon className="w-6 h-6" /></button>
        <AuthHeader image="https://i.imgur.com/cGSVt8y.png" title="Forgot Password" subtitle="Please enter your phone number. We will send a code to your phone to reset your password." />
        <form className="w-full">
            <InputField Icon={PhoneIcon} type="text" placeholder="Enter phone number" />
            <button type="button" onClick={() => setPage('otp')} className="w-full mt-6 bg-green-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-green-700 transition-colors">
                Get OTP
            </button>
        </form>
    </>
);

const VerifyOTP: React.FC<{ setPage: (page: AuthPage) => void; onBack: () => void; }> = ({ setPage, onBack }) => (
     <>
        <button onClick={onBack} className="self-start mb-6"><ArrowLeftIcon className="w-6 h-6" /></button>
        <AuthHeader image="https://i.imgur.com/uRKBg1Q.png" title="Verify OTP" subtitle="We have just sent a 6 digit code to your entered number. Enter the code below." />
        <form className="w-full">
            <div className="flex justify-center gap-2 mb-4">
                {[...Array(6)].map((_, i) => (
                     <input key={i} type="text" maxLength={1} className="w-12 h-14 text-center text-2xl font-bold bg-gray-100 rounded-lg border-2 border-gray-200 focus:border-green-500 focus:ring-0" />
                ))}
            </div>
             <p className="text-center text-gray-500 mb-6">Didn't receive any code? <button type="button" className="font-semibold text-green-600 hover:underline">Resend</button></p>
            <button type="button" onClick={() => setPage('reset')} className="w-full bg-green-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-green-700 transition-colors">
                Verify
            </button>
        </form>
    </>
);

const ResetPassword: React.FC<{ onPasswordReset: () => void }> = ({ onPasswordReset }) => (
     <>
        <button className="self-start mb-6 opacity-0"><ArrowLeftIcon className="w-6 h-6" /></button>
        <AuthHeader image="https://i.imgur.com/PAn0pXf.png" title="Reset Password" subtitle="Use at least 6 characters strong password" />
        <form className="w-full">
            <InputField Icon={LockIcon} type="password" placeholder="Enter new password" />
            <InputField Icon={LockIcon} type="password" placeholder="Re enter password" />
            <button type="button" onClick={onPasswordReset} className="w-full mt-6 bg-green-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-green-700 transition-colors">
                Reset
            </button>
        </form>
    </>
);

const PersonalDetails: React.FC<{ onDetailsSaved: () => void }> = ({ onDetailsSaved }) => (
    <>
        <button className="self-start mb-6 opacity-0"><ArrowLeftIcon className="w-6 h-6" /></button>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 self-start">Personal Details</h1>
        <p className="text-gray-500 mb-8 self-start">Your personal information will helps our service to reach you easily</p>
        
        <div className="relative mb-8 self-center">
            <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center">
                <UserIcon className="w-16 h-16 text-gray-400" />
            </div>
            <button className="absolute bottom-1 right-1 bg-green-100 text-green-700 rounded-full p-2 border-2 border-white">
                <CameraIcon className="w-5 h-5" />
            </button>
        </div>

        <form className="w-full">
            <InputField Icon={UserIcon} type="text" placeholder="Full name" />
            <InputField Icon={LocationPinIcon} type="text" placeholder="Address" />
            <InputField Icon={LocationPinIcon} type="text" placeholder="Post code" />
            <button type="button" onClick={onDetailsSaved} className="w-full mt-6 bg-green-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-green-700 transition-colors">
                Save
            </button>
        </form>
    </>
);

export default AuthScreen;