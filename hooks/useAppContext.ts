
import { createContext, useContext } from 'react';
import { Page, Athlete, User } from '../types';

interface AppContextType {
  isLoggedIn: boolean;
  user: User | null;
  navigateTo: (page: Page, athlete?: Athlete) => void;
  login: () => void;
  logout: () => void;
  openLoginModal: () => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
