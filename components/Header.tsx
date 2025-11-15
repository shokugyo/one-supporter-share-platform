
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { UserIcon, ArrowLeftOnRectangleIcon, BellIcon } from './icons/Icons';


const Header: React.FC = () => {
  const { isLoggedIn, user, navigateTo, logout, openLoginModal } = useAppContext();

  return (
    <header className="bg-brand-gray/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-brand-dark/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <button onClick={() => navigateTo('home')} className="flex-shrink-0 text-white flex items-center">
              <span className="font-heading text-4xl font-bold text-brand-gold tracking-wider">OSSP</span>
              <span className="ml-3 font-heading text-xl text-brand-text hidden md:block">ONE Supporter Share Platform</span>
            </button>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => navigateTo('home')} className="font-heading text-lg text-brand-text-secondary hover:text-brand-gold transition-colors duration-300">ATHLETES</button>
            <button onClick={() => navigateTo('marketplace')} className="font-heading text-lg text-brand-text-secondary hover:text-brand-gold transition-colors duration-300">MARKETPLACE</button>
            {isLoggedIn && (
              <button onClick={() => navigateTo('dashboard')} className="font-heading text-lg text-brand-text-secondary hover:text-brand-gold transition-colors duration-300">DASHBOARD</button>
            )}
          </nav>
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <button className="p-2 text-brand-text-secondary hover:text-brand-gold rounded-full transition-colors">
                  <BellIcon className="h-6 w-6" />
                </button>
                <div className="relative group">
                  <button className="flex items-center space-x-2 p-2 bg-brand-light-gray rounded-full">
                    <UserIcon className="h-6 w-6 text-brand-gold" />
                    <span className="text-brand-text text-sm font-semibold hidden lg:block">{user?.email}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-brand-gray rounded-md shadow-lg py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-95 group-hover:scale-100 origin-top-right">
                    <button onClick={() => navigateTo('dashboard')} className="block px-4 py-2 text-sm text-brand-text w-full text-left hover:bg-brand-light-gray">Dashboard</button>
                    <button onClick={logout} className="block px-4 py-2 text-sm text-brand-text w-full text-left hover:bg-brand-light-gray">Logout</button>
                  </div>
                </div>
              </>
            ) : (
              <button onClick={openLoginModal} className="flex items-center justify-center bg-brand-gold hover:bg-brand-light-gold text-brand-dark font-bold py-2 px-6 rounded-md transition duration-300 ease-in-out transform hover:scale-105">
                <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-2" />
                <span>Login / Sign Up</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
