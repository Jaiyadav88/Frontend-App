import React, { useState, useEffect } from 'react';
import { Users, Gift, TrendingUp, Package } from 'lucide-react';
import { apiService } from '../services/api';
import { Customer, RewardItem } from '../types';

const Dashboard: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [rewards, setRewards] = useState<RewardItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [customersData, rewardsData] = await Promise.all([
          apiService.getCustomers(),
          apiService.getRewards()
        ]);
        setCustomers(customersData);
        setRewards(rewardsData);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const stats = [
    {
      title: 'Total Customers',
      value: customers.length.toString(),
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%'
    },
    {
      title: 'Available Rewards',
      value: rewards.length.toString(),
      icon: Gift,
      color: 'bg-emerald-500',
      change: '+8%'
    },
    {
      title: 'Total Points Distributed',
      value: customers.reduce((total, customer) => total + customer.points, 0).toLocaleString(),
      icon: TrendingUp,
      color: 'bg-purple-500',
      change: '+23%'
    },
    {
      title: 'Pending Fulfillments',
      value: '12',
      icon: Package,
      color: 'bg-amber-500',
      change: '-5%'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Overview</h2>
        <p className="text-gray-600">Monitor your rewards program performance and key metrics.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-green-600 text-sm font-medium">{stat.change}</span>
                <span className="text-gray-500 text-sm ml-1">from last month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Customers */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Customers by Points</h3>
          <div className="space-y-4">
            {customers
              .sort((a, b) => b.points - a.points)
              .slice(0, 5)
              .map((customer) => (
                <div key={customer.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium text-sm">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{customer.name}</p>
                      <p className="text-xs text-gray-500">{customer.tier} Tier</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-purple-600">{customer.points.toLocaleString()} pts</span>
                </div>
              ))}
          </div>
        </div>

        {/* Featured Rewards */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Rewards</h3>
          <div className="space-y-4">
            {rewards
              .filter(reward => reward.featured)
              .slice(0, 3)
              .map((reward) => (
                <div key={reward.id} className="flex items-center space-x-3">
                  <img
                    src={reward.imageUrl}
                    alt={reward.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{reward.name}</p>
                    <p className="text-xs text-gray-500">{reward.category}</p>
                  </div>
                  <span className="text-sm font-bold text-emerald-600">{reward.pointsCost} pts</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;