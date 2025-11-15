
import React, { useState, useMemo } from 'react';
import { Athlete, SupporterShareNFT } from '../types';
import { ClockIcon, TicketIcon, VideoCameraIcon, GiftIcon, CheckIcon } from '../components/icons/Icons';

interface AthleteDetailPageProps {
  athlete: Athlete;
  purchaseNft: (nft: SupporterShareNFT, quantity: number, totalPrice: number) => void;
  isLoggedIn: boolean;
  openLoginModal: () => void;
}

const StatItem: React.FC<{ label: string; value: string | number; }> = ({ label, value }) => (
  <div className="bg-brand-gray p-4 rounded-lg text-center">
    <p className="text-sm text-brand-text-secondary font-semibold uppercase">{label}</p>
    <p className="text-2xl font-bold text-brand-gold font-heading">{value}</p>
  </div>
);

const PerkIcon: React.FC<{ icon: string }> = ({ icon }) => {
    switch(icon) {
        case 'ticket': return <TicketIcon className="h-6 w-6 text-brand-gold" />;
        case 'video': return <VideoCameraIcon className="h-6 w-6 text-brand-gold" />;
        case 'gift': return <GiftIcon className="h-6 w-6 text-brand-gold" />;
        default: return null;
    }
}

const AthleteDetailPage: React.FC<AthleteDetailPageProps> = ({ athlete, purchaseNft, isLoggedIn, openLoginModal }) => {
  const [quantity, setQuantity] = useState(1);
  const totalPrice = useMemo(() => quantity * athlete.nft.price, [quantity, athlete.nft.price]);
  
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (value >= 0 && value <= athlete.nft.remainingSupply) {
      setQuantity(value);
    } else if (e.target.value === '') {
        setQuantity(0);
    }
  };

  const handlePurchase = () => {
    if (!isLoggedIn) {
      openLoginModal();
      return;
    }
    if (quantity > 0) {
      purchaseNft(athlete.nft, quantity, totalPrice);
    }
  };

  const percentageRaised = (athlete.nft.totalRaised / (athlete.nft.initialSupply * athlete.nft.price)) * 100;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <div className="sticky top-28">
            <img src={athlete.imageUrl} alt={athlete.name} className="w-full h-auto object-cover rounded-lg shadow-2xl" />
            <div className="mt-8 bg-brand-gray p-6 rounded-lg shadow-lg">
                <h3 className="font-heading text-3xl text-brand-gold mb-4">Official Sponsors</h3>
                <div className="flex flex-wrap gap-4 items-center">
                    {athlete.sponsors.map(sponsor => (
                        <div key={sponsor.name} className="bg-brand-light-gray p-2 rounded">
                            <img src={sponsor.logoUrl} alt={sponsor.name} className="h-10 object-contain"/>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-8">
          <div>
            <h1 className="font-heading text-6xl font-bold uppercase text-white">{athlete.name}</h1>
            <p className="text-2xl text-brand-gold font-semibold">"{athlete.nickname}"</p>
            <div className="flex items-center space-x-4 mt-2 text-brand-text-secondary">
              <span>{athlete.division}</span>
              <span>•</span>
              <span>{athlete.country}</span>
            </div>
          </div>
          
          <p className="text-brand-text leading-relaxed">{athlete.bio}</p>
          
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-brand-gray p-6 rounded-lg shadow-lg">
                    <h3 className="font-heading text-3xl text-brand-gold mb-4">Supporter Benefits</h3>
                    <ul className="space-y-3">
                        {athlete.nft.perks.map(perk => (
                             <li key={perk.description} className="flex items-center space-x-3">
                                <PerkIcon icon={perk.icon} />
                                <span className="text-brand-text">{perk.description}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-brand-gray p-6 rounded-lg shadow-lg">
                    <h3 className="font-heading text-3xl text-brand-gold mb-4">Revenue Sources</h3>
                     <ul className="space-y-3">
                        {athlete.nft.revenueSources.map(source => (
                             <li key={source} className="flex items-center space-x-3">
                                <CheckIcon className="h-6 w-6 text-green-500"/>
                                <span className="text-brand-text">{source}</span>
                            </li>
                        ))}
                    </ul>
                </div>
           </div>

          <div className="bg-brand-gray p-6 rounded-lg shadow-lg">
            <h3 className="font-heading text-3xl text-brand-gold mb-4">Supporter Share Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <StatItem label="Share Price" value={`${athlete.nft.price} USDC`} />
              <StatItem label="Cap" value={`${athlete.nft.revenueCapMultiplier}x`} />
              <StatItem label="Period" value={`${athlete.nft.distributionPeriodMonths} Mo.`} />
              <StatItem label="Supply" value={athlete.nft.initialSupply.toLocaleString()} />
            </div>

            <div className="mb-4">
              <div className="flex justify-between mb-1 text-sm text-brand-text-secondary">
                <span>Raised: ${athlete.nft.totalRaised.toLocaleString()}</span>
                <span>Goal: ${(athlete.nft.price * athlete.nft.initialSupply).toLocaleString()}</span>
              </div>
              <div className="w-full bg-brand-light-gray rounded-full h-4">
                <div className="bg-gradient-to-r from-brand-gold to-brand-light-gold h-4 rounded-full text-center text-xs text-brand-dark font-bold flex items-center justify-center" style={{ width: `${percentageRaised}%` }}>
                  {percentageRaised > 10 && `${percentageRaised.toFixed(1)}%`}
                </div>
              </div>
            </div>
            
            <div className="mt-6 border-t border-brand-light-gray pt-6">
                <h4 className="font-semibold text-white mb-2">Purchase Shares</h4>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <input
                        type="number"
                        min="1"
                        max={athlete.nft.remainingSupply}
                        value={quantity}
                        onChange={handleQuantityChange}
                        className="w-full sm:w-1/3 bg-brand-light-gray border border-brand-light-gray text-white text-lg rounded-md px-4 py-3 focus:ring-brand-gold focus:border-brand-gold"
                    />
                    <button 
                        onClick={handlePurchase} 
                        disabled={quantity === 0 && isLoggedIn}
                        className="w-full sm:w-auto flex-grow bg-brand-gold hover:bg-brand-light-gold text-brand-dark font-bold py-3 px-8 rounded-md transition duration-300 text-lg disabled:bg-gray-500 disabled:cursor-not-allowed">
                        {isLoggedIn ? `Buy for ${totalPrice.toLocaleString()} USDC` : 'Login to Purchase'}
                    </button>
                </div>
                <p className="text-xs text-brand-text-secondary mt-2 text-right">{athlete.nft.remainingSupply.toLocaleString()} shares remaining</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AthleteDetailPage;
