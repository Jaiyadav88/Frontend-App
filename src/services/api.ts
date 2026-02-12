import { Customer, RewardItem, RewardCatalog, Transaction, Fulfillment, FulfillmentByCustomer, VendorRewardItem } from '../types';

// Mock API base URL - replace with your actual API URL
const API_BASE = '/api/v1.0';

// Mock data for development
const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1-555-0123',
    points: 2450,
    tier: 'Gold',
    joinDate: '2023-01-15',
    lastActivity: '2024-01-08'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@email.com',
    points: 890,
    tier: 'Silver',
    joinDate: '2023-06-20',
    lastActivity: '2024-01-07'
  }
];

const mockRewards: RewardItem[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Premium noise-canceling wireless headphones',
    pointsCost: 1200,
    category: 'Electronics',
    imageUrl: 'https://images.pexels.com/photos/3783471/pexels-photo-3783471.jpeg?auto=compress&cs=tinysrgb&w=400',
    availability: 25,
    vendor: 'TechCorp',
    featured: true
  },
  {
    id: '2',
    name: 'Gift Card - $50',
    description: 'Amazon gift card worth $50',
    pointsCost: 500,
    category: 'Gift Cards',
    imageUrl: 'https://images.pexels.com/photos/4968630/pexels-photo-4968630.jpeg?auto=compress&cs=tinysrgb&w=400',
    availability: 100,
    vendor: 'Amazon',
    featured: false
  },
  {
    id: '3',
    name: 'Coffee Maker',
    description: 'Professional espresso machine',
    pointsCost: 2000,
    category: 'Home & Kitchen',
    imageUrl: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=400',
    availability: 15,
    vendor: 'KitchenPro',
    featured: true
  }
];

class ApiService {
  // Customer endpoints
  async getCustomers(): Promise<Customer[]> {
    // Mock implementation
    return new Promise(resolve => {
      setTimeout(() => resolve(mockCustomers), 500);
    });
  }

  async getCustomer(id: string): Promise<Customer> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const customer = mockCustomers.find(c => c.id === id);
        if (customer) resolve(customer);
        else reject(new Error('Customer not found'));
      }, 300);
    });
  }

  async updateCustomer(customer: Customer): Promise<Customer> {
    return new Promise(resolve => {
      setTimeout(() => resolve(customer), 400);
    });
  }

  async createCustomer(customer: Omit<Customer, 'id'>): Promise<Customer> {
    return new Promise(resolve => {
      setTimeout(() => resolve({ ...customer, id: Date.now().toString() }), 400);
    });
  }

  // Reward endpoints
  async getRewards(): Promise<RewardItem[]> {
    return new Promise(resolve => {
      setTimeout(() => resolve(mockRewards), 400);
    });
  }

  async getReward(id: string): Promise<RewardItem> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const reward = mockRewards.find(r => r.id === id);
        if (reward) resolve(reward);
        else reject(new Error('Reward not found'));
      }, 300);
    });
  }

  async getRewardCategories(): Promise<string[]> {
    return new Promise(resolve => {
      setTimeout(() => {
        const categories = [...new Set(mockRewards.map(r => r.category))];
        resolve(categories);
      }, 200);
    });
  }

  // Transaction endpoints
  async getTransactions(customerId: string): Promise<Transaction[]> {
    const mockTransactions: Transaction[] = [
      {
        id: '1',
        customerId,
        type: 'EARN',
        points: 150,
        description: 'Purchase bonus',
        timestamp: '2024-01-08T10:30:00Z',
        status: 'COMPLETED'
      },
      {
        id: '2',
        customerId,
        type: 'REDEEM',
        points: -500,
        description: 'Gift Card redemption',
        timestamp: '2024-01-06T14:20:00Z',
        status: 'COMPLETED',
        rewardId: '2'
      }
    ];

    return new Promise(resolve => {
      setTimeout(() => resolve(mockTransactions), 300);
    });
  }

  // Fulfillment endpoints
  async createFulfillment(fulfillment: Omit<Fulfillment, 'id'>): Promise<Fulfillment> {
    return new Promise(resolve => {
      setTimeout(() => resolve({ ...fulfillment, id: Date.now().toString() }), 400);
    });
  }

  async getFulfillmentsByCustomer(customerId: string): Promise<FulfillmentByCustomer> {
    const mockFulfillments: Fulfillment[] = [
      {
        id: '1',
        customerId,
        rewardId: '1',
        status: 'SHIPPED',
        requestDate: '2024-01-05T10:00:00Z',
        expectedDelivery: '2024-01-12T10:00:00Z',
        trackingNumber: 'TRK123456789'
      }
    ];

    return new Promise(resolve => {
      setTimeout(() => resolve({
        customerId,
        fulfillments: mockFulfillments,
        totalPending: 1,
        totalCompleted: 0
      }), 400);
    });
  }

  // Vendor endpoints
  async getVendorItems(): Promise<VendorRewardItem[]> {
    const mockVendorItems: VendorRewardItem[] = [
      {
        id: '1',
        vendorId: 'vendor1',
        vendorName: 'TechCorp',
        itemName: 'Wireless Headphones',
        pointsCost: 1200,
        category: 'Electronics',
        stock: 25,
        lastUpdated: '2024-01-08T09:00:00Z'
      }
    ];

    return new Promise(resolve => {
      setTimeout(() => resolve(mockVendorItems), 300);
    });
  }
}

export const apiService = new ApiService();