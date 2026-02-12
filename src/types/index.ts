export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  points: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  joinDate: string;
  lastActivity: string;
}

export interface RewardItem {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  category: string;
  imageUrl: string;
  availability: number;
  vendor?: string;
  featured: boolean;
}

export interface RewardCatalog {
  id: string;
  name: string;
  description: string;
  items: RewardItem[];
}

export interface Transaction {
  id: string;
  customerId: string;
  type: 'EARN' | 'REDEEM' | 'BONUS';
  points: number;
  description: string;
  timestamp: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  rewardId?: string;
}

export interface Fulfillment {
  id: string;
  customerId: string;
  rewardId: string;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  requestDate: string;
  expectedDelivery?: string;
  trackingNumber?: string;
}

export interface FulfillmentByCustomer {
  customerId: string;
  fulfillments: Fulfillment[];
  totalPending: number;
  totalCompleted: number;
}

export interface VendorRewardItem {
  id: string;
  vendorId: string;
  vendorName: string;
  itemName: string;
  pointsCost: number;
  category: string;
  stock: number;
  lastUpdated: string;
}