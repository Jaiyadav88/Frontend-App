import { useState } from "react";
import { motion } from "framer-motion";
import { RewardCard } from "@/components/rewards/RewardCard";
import type { RewardItem } from "@/types/api";

const mockRewards: RewardItem[] = [
  {
    rewardId: "1",
    name: "Starbucks Gift Card $25",
    category: "Gift Cards",
    pointsCost: 2500,
    available: true,
    description: "Valid at all Starbucks locations",
    rating: 4.8,
  },
  {
    rewardId: "2",
    name: "Amazon Gift Card $50",
    category: "Gift Cards",
    pointsCost: 5000,
    available: true,
    description: "Shop anything on Amazon",
    rating: 4.9,
  },
  {
    rewardId: "3",
    name: "Netflix Premium Month",
    category: "Entertainment",
    pointsCost: 4500,
    available: true,
    description: "1 month of Netflix Premium",
    rating: 4.7,
  },
  {
    rewardId: "4",
    name: "Sony WH-1000XM5 Headphones",
    category: "Electronics",
    pointsCost: 15000,
    available: false,
    description: "Premium wireless headphones",
    rating: 4.9,
  },
  {
    rewardId: "5",
    name: "Gaming T-Shirt",
    category: "Merchandise",
    pointsCost: 1500,
    available: true,
    description: "Exclusive Almost Rewards merchandise",
    rating: 4.5,
  },
  {
    rewardId: "6",
    name: "Disney+ Annual Pass",
    category: "Entertainment",
    pointsCost: 8500,
    available: true,
    description: "1 year of Disney+ streaming",
    rating: 4.8,
  },
];

export default function Rewards() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [userPoints] = useState(12450);

  const toggleFavorite = (id: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <h1 className="text-4xl font-bold text-foreground">Available Rewards</h1>
        <p className="text-muted-foreground mt-2">You have {userPoints.toLocaleString()} points available</p>
      </motion.div>

      <div className="flex gap-2 flex-wrap">
        {["Gift Cards", "Entertainment", "Merchandise", "Electronics"].map((category) => (
          <button
            key={category}
            className="px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium"
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockRewards.map((reward, idx) => (
          <motion.div
            key={reward.rewardId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <RewardCard
              reward={reward}
              isFavorite={favorites.has(reward.rewardId)}
              onToggleFavorite={toggleFavorite}
              userPoints={userPoints}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
