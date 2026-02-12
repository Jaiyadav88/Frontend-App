import { motion } from "framer-motion";
import { TransactionRow } from "@/components/transactions/TransactionRow";
import type { Transaction } from "@/types/api";

const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "earn",
    description: "Purchase at Best Buy",
    points: 450,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    type: "bonus",
    description: "Birthday Bonus",
    points: 500,
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    type: "redeem",
    description: "Redeemed for Starbucks Gift Card",
    points: -2500,
    date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "4",
    type: "earn",
    description: "Flight booking with United",
    points: 1200,
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "5",
    type: "adjustment",
    description: "Loyalty Program Adjustment",
    points: 100,
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "6",
    type: "redeem",
    description: "Redeemed for Netflix",
    points: -4500,
    date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function Transactions() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <h1 className="text-4xl font-bold text-foreground">Transaction History</h1>
        <p className="text-muted-foreground mt-2">View all your points activity</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card-elevated rounded-xl overflow-hidden">
        <div className="space-y-0">
          {mockTransactions.map((transaction, idx) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + idx * 0.05 }}
              className="border-b border-muted/50 last:border-b-0"
            >
              <TransactionRow transaction={transaction} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card-elevated rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Total Earned</p>
          <p className="text-3xl font-bold text-success mt-1">+2,150</p>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="glass-card-elevated rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Total Redeemed</p>
          <p className="text-3xl font-bold text-primary mt-1">-7,000</p>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="glass-card-elevated rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Current Balance</p>
          <p className="text-3xl font-bold text-foreground mt-1">12,450</p>
        </motion.div>
      </div>
    </div>
  );
}
