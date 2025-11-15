
import React from 'react';
import { Athlete } from '../types';

interface AthleteCardProps {
  athlete: Athlete;
  onSelect: (athlete: Athlete) => void;
}

const AthleteCard: React.FC<AthleteCardProps> = ({ athlete, onSelect }) => {
  const percentageRaised = (athlete.nft.totalRaised / (athlete.nft.initialSupply * athlete.nft.price)) * 100;

  return (
    <div 
      className="bg-brand-gray rounded-lg overflow-hidden shadow-lg hover:shadow-brand-gold/20 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
      onClick={() => onSelect(athlete)}
    >
      <div className="relative h-96">
        <img className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110" src={athlete.imageUrl} alt={athlete.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6">
          <h2 className="font-heading text-4xl text-white font-bold uppercase tracking-wide">{athlete.name}</h2>
          <p className="text-brand-gold font-semibold text-lg">"{athlete.nickname}"</p>
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-bold text-brand-text-secondary">{athlete.division}</span>
          <span className="text-sm font-bold text-brand-text-secondary">{athlete.country}</span>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between text-white">
            <span>Share Price:</span>
            <span className="font-bold text-brand-gold">{athlete.nft.price} USDC</span>
          </div>
          <div className="w-full bg-brand-light-gray rounded-full h-2.5">
            <div className="bg-brand-gold h-2.5 rounded-full" style={{ width: `${percentageRaised}%` }}></div>
          </div>
          <div className="flex justify-between text-xs text-brand-text-secondary">
            <span>{percentageRaised.toFixed(1)}% Funded</span>
            <span>${(athlete.nft.price * athlete.nft.initialSupply).toLocaleString()} Goal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AthleteCard;
