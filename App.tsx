
import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AthleteDetailPage from './pages/AthleteDetailPage';
import DashboardPage from './pages/DashboardPage';
import MarketplacePage from './pages/MarketplacePage';
import LoginModal from './components/LoginModal';
import { Page, Athlete, User, SupporterShareNFT } from './types';
import { AppContext } from './hooks/useAppContext';
import { MOCK_ATHLETES, MOCK_USER, MOCK_MARKETPLACE_LISTINGS, MOCK_ATHLETE_UPDATES } from './data/mockData';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
    setUser(MOCK_USER);
    setIsLoginModalOpen(false);
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentPage('home');
  }, []);

  const openLoginModal = useCallback(() => {
    setIsLoginModalOpen(true);
  }, []);
  
  const closeLoginModal = useCallback(() => {
    setIsLoginModalOpen(false);
  }, []);


  const navigateTo = useCallback((page: Page, athlete?: Athlete) => {
    setCurrentPage(page);
    if (athlete) {
      setSelectedAthlete(athlete);
    }
    window.scrollTo(0, 0);
  }, []);
  
  const purchaseNft = useCallback((nft: SupporterShareNFT, quantity: number, totalPrice: number) => {
      setUser(prevUser => {
          if (!prevUser) return null;
          const existingHolding = prevUser.holdings.find(h => h.athleteId === nft.athleteId);
          let newHoldings;
          if (existingHolding) {
              newHoldings = prevUser.holdings.map(h => 
                  h.athleteId === nft.athleteId ? { ...h, quantity: h.quantity + quantity } : h
              );
          } else {
              newHoldings = [...prevUser.holdings, { ...nft, quantity }];
          }
          return { ...prevUser, holdings: newHoldings };
      });
      alert(`Successfully purchased ${quantity} ${nft.name} for ${totalPrice} USDC!`);
      navigateTo('dashboard');
  }, [navigateTo]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigateTo={navigateTo} athletes={MOCK_ATHLETES} />;
      case 'athlete':
        return selectedAthlete ? <AthleteDetailPage athlete={selectedAthlete} purchaseNft={purchaseNft} isLoggedIn={isLoggedIn} openLoginModal={openLoginModal} /> : <HomePage navigateTo={navigateTo} athletes={MOCK_ATHLETES} />;
      case 'dashboard':
        return isLoggedIn && user ? <DashboardPage user={user} athleteUpdates={MOCK_ATHLETE_UPDATES} /> : <HomePage navigateTo={navigateTo} athletes={MOCK_ATHLETES} />;
      case 'marketplace':
        return <MarketplacePage listings={MOCK_MARKETPLACE_LISTINGS} />;
      default:
        return <HomePage navigateTo={navigateTo} athletes={MOCK_ATHLETES} />;
    }
  };

  const contextValue = useMemo(() => ({
    isLoggedIn,
    user,
    navigateTo,
    login: handleLogin,
    logout: handleLogout,
    openLoginModal,
  }), [isLoggedIn, user, navigateTo, handleLogin, handleLogout, openLoginModal]);

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen flex flex-col font-sans bg-brand-dark">
        <Header />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderPage()}
        </main>
        <Footer />
        <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} onLogin={handleLogin} />
      </div>
    </AppContext.Provider>
  );
};

export default App;
