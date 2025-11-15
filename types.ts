
export type Page = 'home' | 'athlete' | 'dashboard' | 'marketplace';

export interface Athlete {
  id: string;
  name: string;
  nickname: string;
  division: string;
  country: string;
  imageUrl: string;
  bio: string;
  sponsors: { name: string, logoUrl: string }[];
  nft: SupporterShareNFT;
}

export interface SupporterShareNFT {
  name: string;
  athleteId: string;
  price: number;
  initialSupply: number;
  remainingSupply: number;
  distributionPeriodMonths: number;
  revenueCapMultiplier: number;
  revenueSources: string[];
  totalRaised: number;
  perks: { icon: string, description: string }[];
}

export interface User {
  email: string;
  kycStatus: 'Verified' | 'Not Verified' | 'Pending';
  holdings: UserHolding[];
  revenueHistory: RevenueDistribution[];
}

export interface UserHolding extends SupporterShareNFT {
  quantity: number;
}

export interface RevenueDistribution {
  date: string;
  athleteName: string;
  amount: number;
}

export interface MarketplaceListing {
  id: string;
  nft: SupporterShareNFT;
  seller: string;
  price: number;
  quantity: number;
  athleteName: string;
  athleteImage: string;
}

export interface AthleteUpdate {
    id: string;
    athleteId: string;
    athleteName: string;
    athleteImage: string;
    timestamp: string;
    updateText: string;
}
