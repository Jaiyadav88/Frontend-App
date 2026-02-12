export interface Transaction {
  id: string;
  type: "earn" | "redeem" | "bonus" | "adjustment";
  description: string;
  points: number;
  date: string;
}

export interface Fulfillment {
  id: string;
  rewardName: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  trackingNumber?: string;
  updatedAt: string;
}

export interface RewardItem {
  rewardId: string;
  name: string;
  category: "Gift Cards" | "Entertainment" | "Merchandise" | "Electronics";
  pointsCost: number;
  image?: string;
  available: boolean;
  description?: string;
  rating?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  totalPoints: number;
  tier: string;
  avatar?: string;
}
