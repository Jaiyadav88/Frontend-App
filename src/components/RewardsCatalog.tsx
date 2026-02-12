import React, { useState, useEffect } from 'react';
import { Search, Filter, Star, ShoppingCart } from 'lucide-react';
import { apiService } from '../services/api';
import { RewardItem } from '../types';

const RewardsCatalog: React.FC = () => {
  const [rewards, setRewards] = useState<RewardItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedReward, setSelectedReward] = useState<RewardItem | null>(null);

  useEffect(() => {
    loadRewardsData();
  }, []);

  const loadRewardsData = async () => {
    try {
      const [rewardsData, categoriesData] = await Promise.all([
        apiService.getRewards(),
        apiService.getRewardCategories()
      ]);
      setRewards(rewardsData);
      setCategories(['All', ...categoriesData]);
    } catch (error) {
      console.error('Failed to load rewards data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRewards = rewards.filter(reward => {
    const matchesSearch = reward.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reward.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || reward.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Rewards Catalog</h2>
        <p className="text-gray-600">Browse and manage available rewards for your customers.</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search rewards..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRewards.map((reward) => (
          <div key={reward.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative">
              <img
                src={reward.imageUrl}
                alt={reward.name}
                className="w-full h-48 object-cover"
              />
              {reward.featured && (
                <div className="absolute top-3 left-3 bg-amber-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                  <Star className="w-3 h-3 mr-1" />
                  Featured
                </div>
              )}
              <div className="absolute top-3 right-3 bg-white bg-opacity-90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium">
                {reward.availability} available
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{reward.name}</h3>
                <span className="text-lg font-bold text-emerald-600 ml-2">{reward.pointsCost}</span>
              </div>
              
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{reward.description}</p>
              
              <div className="flex items-center justify-between mb-4">
                <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                  {reward.category}
                </span>
                {reward.vendor && (
                  <span className="text-xs text-gray-500">by {reward.vendor}</span>
                )}
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedReward(reward)}
                  className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                >
                  View Details
                </button>
                <button className="flex items-center justify-center bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700 transition-colors">
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reward Details Modal */}
      {selectedReward && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedReward.imageUrl}
                alt={selectedReward.name}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setSelectedReward(null)}
                className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm w-8 h-8 rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800"
              >
                ×
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedReward.name}</h3>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                    {selectedReward.category}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-emerald-600 mb-1">
                    {selectedReward.pointsCost} points
                  </div>
                  <div className="text-sm text-gray-500">
                    {selectedReward.availability} available
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6">{selectedReward.description}</p>
              
              {selectedReward.vendor && (
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Vendor Information</h4>
                  <p className="text-gray-600">Provided by {selectedReward.vendor}</p>
                </div>
              )}
              
              <div className="flex space-x-3">
                <button className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                  Process Redemption
                </button>
                <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Edit Reward
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RewardsCatalog;