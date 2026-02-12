import { motion } from "framer-motion";
import { FulfillmentCard } from "@/components/fulfillment/fulfillmentCard";
import type { Fulfillment } from "@/types/api";

const mockFulfillments: Fulfillment[] = [
  {
    id: "FUL-001",
    rewardName: "Starbucks Gift Card $25",
    status: "delivered",
    trackingNumber: "1Z999AA10123456784",
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "FUL-002",
    rewardName: "Gaming T-Shirt",
    status: "shipped",
    trackingNumber: "1Z999AA10123456785",
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "FUL-003",
    rewardName: "Amazon Gift Card $50",
    status: "processing",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "FUL-004",
    rewardName: "Netflix Premium Month",
    status: "pending",
    updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "FUL-005",
    rewardName: "Sony Headphones (Cancelled)",
    status: "cancelled",
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function Fulfillment() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <h1 className="text-4xl font-bold text-foreground">Order Tracking</h1>
        <p className="text-muted-foreground mt-2">Track your redeemed rewards</p>
      </motion.div>

      <div className="flex gap-2 flex-wrap">
        {["All", "Pending", "Processing", "Shipped", "Delivered"].map((status) => (
          <button
            key={status}
            className="px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium"
          >
            {status}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {mockFulfillments.map((fulfillment, idx) => (
          <motion.div
            key={fulfillment.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <FulfillmentCard fulfillment={fulfillment} />
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card-elevated rounded-xl p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Order Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">5</p>
            <p className="text-sm text-muted-foreground mt-1">Total Orders</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-success">1</p>
            <p className="text-sm text-muted-foreground mt-1">Delivered</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-info">1</p>
            <p className="text-sm text-muted-foreground mt-1">Shipped</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-chart-2">2</p>
            <p className="text-sm text-muted-foreground mt-1">In Progress</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
