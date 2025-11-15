
import React from 'react';
import { User, AthleteUpdate } from '../types';
import StatCard from '../components/StatCard';
import { WalletIcon, ChartBarIcon, CheckBadgeIcon } from '../components/icons/Icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardPageProps {
  user: User;
  athleteUpdates: AthleteUpdate[];
}

const DashboardPage: React.FC<DashboardPageProps> = ({ user, athleteUpdates }) => {
  const totalValue = user.holdings.reduce((sum, holding) => sum + holding.quantity * holding.price, 0);
  const totalRevenue = user.revenueHistory.reduce((sum, item) => sum + item.amount, 0);
  
  const heldAthleteIds = new Set(user.holdings.map(h => h.athleteId));
  const relevantUpdates = athleteUpdates.filter(update => heldAthleteIds.has(update.athleteId));


  // Process data for the chart
  const chartData = user.revenueHistory
    .slice()
    .reverse()
    .reduce((acc, item) => {
      const existing = acc.find(d => d.date === item.date);
      if (existing) {
        existing.revenue += item.amount;
      } else {
        acc.push({ date: item.date, revenue: item.amount });
      }
      return acc;
    }, [] as { date: string; revenue: number }[]);


  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-5xl font-bold text-white">My Dashboard</h1>
        <p className="text-lg text-brand-text-secondary">Welcome back, {user.email}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Portfolio Value" value={`$${totalValue.toLocaleString()}`} icon={<WalletIcon className="h-6 w-6 text-brand-dark" />} colorClass="bg-brand-gold" />
        <StatCard title="Total Revenue Earned" value={`$${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} icon={<ChartBarIcon className="h-6 w-6 text-brand-dark" />} colorClass="bg-brand-light-gold" />
        <StatCard title="KYC Status" value={user.kycStatus} icon={<CheckBadgeIcon className="h-6 w-6 text-brand-dark" />} colorClass={user.kycStatus === 'Verified' ? 'bg-green-500' : 'bg-yellow-500'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-brand-gray p-6 rounded-lg shadow-lg">
              <h2 className="font-heading text-3xl text-brand-gold mb-4">My Holdings</h2>
              <div className="space-y-4">
                {user.holdings.length > 0 ? user.holdings.map(holding => (
                  <div key={holding.athleteId} className="bg-brand-light-gray p-4 rounded-md flex items-center justify-between">
                    <div>
                      <p className="font-bold text-lg text-white">{holding.name}</p>
                      <p className="text-sm text-brand-text-secondary">{holding.quantity} Shares</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-xl text-brand-gold">${(holding.quantity * holding.price).toLocaleString()}</p>
                      <p className="text-xs text-brand-text-secondary">(@ ${holding.price}/share)</p>
                    </div>
                  </div>
                )) : (
                    <p className="text-brand-text-secondary text-center py-4">You don't own any shares yet.</p>
                )}
              </div>
            </div>
            <div className="bg-brand-gray p-6 rounded-lg shadow-lg">
                <h2 className="font-heading text-3xl text-brand-gold mb-4">Athlete Updates</h2>
                <div className="space-y-6">
                    {relevantUpdates.length > 0 ? relevantUpdates.map(update => (
                        <div key={update.id} className="flex space-x-4">
                            <img src={update.athleteImage} alt={update.athleteName} className="h-12 w-12 rounded-full object-cover"/>
                            <div>
                                <div className="flex items-baseline space-x-2">
                                    <p className="font-bold text-white">{update.athleteName}</p>
                                    <p className="text-xs text-brand-text-secondary">{update.timestamp}</p>
                                </div>
                                <p className="text-brand-text">{update.updateText}</p>
                            </div>
                        </div>
                    )) : (
                         <p className="text-brand-text-secondary text-center py-4">No updates from your athletes yet. Purchase shares to see their feed!</p>
                    )}
                </div>
            </div>
        </div>

        <div className="lg:col-span-1 bg-brand-gray p-6 rounded-lg shadow-lg">
          <h2 className="font-heading text-3xl text-brand-gold mb-4">Revenue History</h2>
          <div className="h-64 mb-4">
             <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="date" stroke="#A0A0A0" fontSize={12} />
                  <YAxis stroke="#A0A0A0" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #333' }} />
                  <Legend wrapperStyle={{ fontSize: '14px' }} />
                  <Line type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
          </div>
          <div className="space-y-2 max-h-48 overflow-y-auto">
             {user.revenueHistory.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                    <span className="text-brand-text-secondary">{item.date} - {item.athleteName}</span>
                    <span className="font-semibold text-green-400">+${item.amount.toFixed(2)}</span>
                </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
