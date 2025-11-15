
import React from 'react';
import { Page, Athlete } from '../types';
import AthleteCard from '../components/AthleteCard';

interface HomePageProps {
  navigateTo: (page: Page, athlete?: Athlete) => void;
  athletes: Athlete[];
}

const HomePage: React.FC<HomePageProps> = ({ navigateTo, athletes }) => {
  return (
    <div className="space-y-12">
      <div className="text-center py-16 px-4">
        <h1 className="font-heading text-6xl md:text-8xl font-bold text-brand-gold uppercase tracking-wider">
          Own A Piece of Greatness
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-brand-text-secondary max-w-3xl mx-auto">
          Invest in your favorite ONE Championship athletes. Share in their success and unlock exclusive perks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {athletes.map((athlete) => (
          <AthleteCard key={athlete.id} athlete={athlete} onSelect={(ath) => navigateTo('athlete', ath)} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
