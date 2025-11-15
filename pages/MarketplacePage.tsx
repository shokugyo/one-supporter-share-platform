
import React from 'react';
import { MarketplaceListing } from '../types';

interface MarketplacePageProps {
  listings: MarketplaceListing[];
}

const MarketplacePage: React.FC<MarketplacePageProps> = ({ listings }) => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-5xl font-bold text-white">Marketplace</h1>
        <p className="text-lg text-brand-text-secondary">Buy and sell Supporter Shares from other fans.</p>
      </div>

      <div className="bg-brand-gray rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-brand-light-gray">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Athlete</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Quantity</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Price per Share</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Total Value</th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-light-gray">
              {listings.map((listing) => (
                <tr key={listing.id} className="hover:bg-brand-light-gray/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12">
                        <img className="h-12 w-12 rounded-full object-cover" src={listing.athleteImage} alt={listing.athleteName} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-white">{listing.athleteName}</div>
                        <div className="text-xs text-brand-text-secondary">{listing.nft.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-brand-text">{listing.quantity}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-brand-gold font-semibold">{listing.price.toLocaleString()} USDC</div>
                  </td>
                   <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-brand-text-secondary">{(listing.price * listing.quantity).toLocaleString()} USDC</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="bg-brand-gold hover:bg-brand-light-gold text-brand-dark font-bold py-2 px-4 rounded-md transition duration-300">
                      Buy
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;
