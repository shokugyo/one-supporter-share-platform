
import React from 'react';
import { XMarkIcon, ArrowLeftOnRectangleIcon } from './icons/Icons';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity" onClick={onClose}>
      <div className="bg-brand-gray rounded-lg shadow-2xl p-8 m-4 max-w-sm w-full relative transform transition-all" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-brand-text-secondary hover:text-white">
          <XMarkIcon className="h-6 w-6" />
        </button>

        <div className="text-center">
          <h2 className="font-heading text-4xl font-bold text-brand-gold">Welcome</h2>
          <p className="text-brand-text-secondary mt-2">Login or sign up to continue</p>
        </div>

        <div className="mt-8 space-y-4">
            <button 
                onClick={onLogin} 
                className="w-full flex items-center justify-center bg-white text-gray-700 font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-gray-100 transition-colors">
                <img src="https://picsum.photos/seed/google/24/24" alt="Google" className="h-6 w-6 mr-3"/>
                Continue with Google
            </button>
            {/* Add other social logins here */}
            <button 
                onClick={onLogin}
                className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-colors">
                 <img src="https://picsum.photos/seed/facebook/24/24" alt="Facebook" className="h-6 w-6 mr-3"/>
                Continue with Facebook
            </button>
        </div>
        
        <div className="my-6 flex items-center">
            <div className="flex-grow border-t border-brand-light-gray"></div>
            <span className="flex-shrink mx-4 text-brand-text-secondary text-sm">OR</span>
            <div className="flex-grow border-t border-brand-light-gray"></div>
        </div>
        
        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-brand-text-secondary mb-1">Email</label>
                    <input 
                        type="email" 
                        id="email" 
                        placeholder="you@example.com"
                        className="w-full bg-brand-light-gray border border-brand-light-gray/50 text-white rounded-lg px-4 py-3 focus:ring-brand-gold focus:border-brand-gold"
                    />
                </div>
                <button 
                    type="submit"
                    className="w-full flex items-center justify-center bg-brand-gold hover:bg-brand-light-gold text-brand-dark font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105">
                     <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-2" />
                    Continue with Email
                </button>
            </div>
        </form>
         <p className="text-xs text-brand-text-secondary mt-6 text-center">
            By continuing, you agree to our <a href="#" className="underline hover:text-brand-gold">Terms of Service</a> and <a href="#" className="underline hover:text-brand-gold">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
