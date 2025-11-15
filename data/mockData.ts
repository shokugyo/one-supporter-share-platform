
import { Athlete, User, MarketplaceListing, AthleteUpdate } from '../types';

export const MOCK_ATHLETES: Athlete[] = [
  {
    id: 'demetrious-johnson',
    name: 'Demetrious Johnson',
    nickname: 'Mighty Mouse',
    division: 'Flyweight',
    country: 'USA',
    imageUrl: 'https://picsum.photos/seed/dj/600/800',
    bio: 'ONE Flyweight World Champion and widely considered one of the greatest mixed martial artists of all time. Known for his incredible speed, technical skill, and well-rounded game.',
    sponsors: [
      { name: 'Sponsor A', logoUrl: 'https://picsum.photos/seed/sponsorA/200/100' },
      { name: 'Sponsor B', logoUrl: 'https://picsum.photos/seed/sponsorB/200/100' },
    ],
    nft: {
      name: 'Mighty Mouse Share',
      athleteId: 'demetrious-johnson',
      price: 150, // USDC
      initialSupply: 5000,
      remainingSupply: 1250,
      distributionPeriodMonths: 36,
      revenueCapMultiplier: 2.0,
      revenueSources: ['Sponsorships', 'Merchandise', 'Digital Content'],
      totalRaised: (5000 - 1250) * 150,
      perks: [
          { icon: 'video', description: 'Exclusive training footage' },
          { icon: 'ticket', description: 'Priority access to meet & greets' },
          { icon: 'gift', description: 'Signed digital merchandise' },
      ]
    },
  },
  {
    id: 'rodtang-jitmuangnon',
    name: 'Rodtang Jitmuangnon',
    nickname: 'The Iron Man',
    division: 'Flyweight Muay Thai',
    country: 'Thailand',
    imageUrl: 'https://picsum.photos/seed/rodtang/600/800',
    bio: 'The reigning ONE Flyweight Muay Thai World Champion, Rodtang is famed for his iron chin, aggressive fighting style, and relentless pressure, making him a fan favorite worldwide.',
     sponsors: [
      { name: 'Sponsor C', logoUrl: 'https://picsum.photos/seed/sponsorC/200/100' },
      { name: 'Sponsor D', logoUrl: 'https://picsum.photos/seed/sponsorD/200/100' },
    ],
    nft: {
      name: 'Iron Man Share',
      athleteId: 'rodtang-jitmuangnon',
      price: 100, // USDC
      initialSupply: 10000,
      remainingSupply: 4500,
      distributionPeriodMonths: 24,
      revenueCapMultiplier: 2.0,
      revenueSources: ['Sponsorships', 'PPV Bonuses', 'Merchandise'],
      totalRaised: (10000 - 4500) * 100,
      perks: [
          { icon: 'video', description: 'Live Q&A sessions (AMA)' },
          { icon: 'ticket', description: 'Raffle for fight-worn gear' },
          { icon: 'gift', description: 'Exclusive "Iron Man" digital art' },
      ]
    },
  },
  {
    id: 'angela-lee',
    name: 'Angela Lee',
    nickname: 'Unstoppable',
    division: 'Atomweight',
    country: 'Singapore',
    imageUrl: 'https://picsum.photos/seed/angela/600/800',
    bio: 'ONE Women\'s Atomweight World Champion and one of the most dominant female fighters in the world. Lee is a submission specialist with a black belt in Brazilian Jiu-Jitsu.',
     sponsors: [
      { name: 'Sponsor E', logoUrl: 'https://picsum.photos/seed/sponsorE/200/100' },
    ],
    nft: {
      name: 'Unstoppable Share',
      athleteId: 'angela-lee',
      price: 125, // USDC
      initialSupply: 7500,
      remainingSupply: 6200,
      distributionPeriodMonths: 36,
      revenueCapMultiplier: 2.5,
      revenueSources: ['Sponsorships', 'Merchandise', 'Social Media'],
      totalRaised: (7500 - 6200) * 125,
       perks: [
          { icon: 'video', description: 'Early access to documentaries' },
          { icon: 'gift', description: 'Personalized thank-you video message' },
      ]
    },
  },
  {
    id: 'christian-lee',
    name: 'Christian Lee',
    nickname: 'The Warrior',
    division: 'Lightweight & Welterweight',
    country: 'Singapore',
    imageUrl: 'https://picsum.photos/seed/christian/600/800',
    bio: 'A two-division ONE World Champion, holding belts in both the Lightweight and Welterweight divisions. Known for his explosive power and finishing ability.',
    sponsors: [
      { name: 'Sponsor F', logoUrl: 'https://picsum.photos/seed/sponsorF/200/100' },
      { name: 'Sponsor G', logoUrl: 'https://picsum.photos/seed/sponsorG/200/100' },
    ],
     nft: {
      name: 'Warrior Share',
      athleteId: 'christian-lee',
      price: 200, // USDC
      initialSupply: 4000,
      remainingSupply: 3100,
      distributionPeriodMonths: 48,
      revenueCapMultiplier: 1.8,
      revenueSources: ['Sponsorships', 'Merchandise', 'Digital Content'],
      totalRaised: (4000 - 3100) * 200,
      perks: [
          { icon: 'video', description: 'Access to "Warrior" training program' },
          { icon: 'ticket', description: 'Voting rights on next walkout song' },
      ]
    },
  },
];

export const MOCK_USER: User = {
  email: 'fan.investor@ossp.com',
  kycStatus: 'Verified',
  holdings: [
    { ...MOCK_ATHLETES[0].nft, quantity: 10 },
    { ...MOCK_ATHLETES[1].nft, quantity: 25 },
  ],
  revenueHistory: [
    { date: '2024-07-01', athleteName: 'Demetrious Johnson', amount: 35.50 },
    { date: '2024-07-01', athleteName: 'Rodtang Jitmuangnon', amount: 42.75 },
    { date: '2024-06-01', athleteName: 'Demetrious Johnson', amount: 32.10 },
    { date: '2024-06-01', athleteName: 'Rodtang Jitmuangnon', amount: 40.20 },
    { date: '2024-05-01', athleteName: 'Demetrious Johnson', amount: 38.90 },
    { date: '2024-05-01', athleteName: 'Rodtang Jitmuangnon', amount: 45.10 },
  ],
};

export const MOCK_MARKETPLACE_LISTINGS: MarketplaceListing[] = [
    { id: 'm1', nft: MOCK_ATHLETES[0].nft, seller: 'user_abc', price: 155, quantity: 5, athleteName: MOCK_ATHLETES[0].name, athleteImage: MOCK_ATHLETES[0].imageUrl },
    { id: 'm2', nft: MOCK_ATHLETES[1].nft, seller: 'user_def', price: 102, quantity: 10, athleteName: MOCK_ATHLETES[1].name, athleteImage: MOCK_ATHLETES[1].imageUrl },
    { id: 'm3', nft: MOCK_ATHLETES[2].nft, seller: 'user_ghi', price: 130, quantity: 2, athleteName: MOCK_ATHLETES[2].name, athleteImage: MOCK_ATHLETES[2].imageUrl },
    { id: 'm4', nft: MOCK_ATHLETES[0].nft, seller: 'user_jkl', price: 158, quantity: 1, athleteName: MOCK_ATHLETES[0].name, athleteImage: MOCK_ATHLETES[0].imageUrl },
];

export const MOCK_ATHLETE_UPDATES: AthleteUpdate[] = [
    {
        id: 'update1',
        athleteId: 'demetrious-johnson',
        athleteName: 'Demetrious Johnson',
        athleteImage: MOCK_ATHLETES[0].imageUrl,
        timestamp: '2 hours ago',
        updateText: 'Great sparring session today getting ready for the next challenge. Feeling fast, feeling strong! Thanks for the support #MightySquad'
    },
    {
        id: 'update2',
        athleteId: 'rodtang-jitmuangnon',
        athleteName: 'Rodtang Jitmuangnon',
        athleteImage: MOCK_ATHLETES[1].imageUrl,
        timestamp: '1 day ago',
        updateText: 'Just finished a 10km run. The hard work never stops. Osu!'
    },
     {
        id: 'update3',
        athleteId: 'demetrious-johnson',
        athleteName: 'Demetrious Johnson',
        athleteImage: MOCK_ATHLETES[0].imageUrl,
        timestamp: '3 days ago',
        updateText: 'Spent the afternoon breaking down tape with the coaches. Always learning, always evolving.'
    },
];
