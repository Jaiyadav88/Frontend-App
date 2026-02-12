import { motion } from "framer-motion";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Gift, TrendingUp, Zap, Award } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <h1 className="text-4xl font-bold text-foreground">Welcome back, User</h1>
          <p className="text-muted-foreground mt-2">Here's your rewards overview</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Points"
          value={12450}
          change="+245 this month"
          changeType="positive"
          icon={Gift}
          delay={0}
        />
        <StatsCard
          title="Points Earned"
          value={5200}
          change="+12% from last month"
          changeType="positive"
          icon={TrendingUp}
          delay={1}
        />
        <StatsCard
          title="Points Redeemed"
          value={1850}
          change="3 rewards claimed"
          changeType="neutral"
          icon={Zap}
          delay={2}
        />
        <StatsCard
          title="Current Tier"
          value="Gold"
          change="350 points to Platinum"
          changeType="neutral"
          icon={Award}
          delay={3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card-elevated rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-foreground mb-4">Points Activity</h2>
          <div className="h-40 flex items-center justify-center text-muted-foreground">
            Chart coming soon...
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card-elevated rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-foreground mb-4">Quick Links</h2>
          <div className="space-y-2">
            <a href="/rewards" className="block p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-foreground">
              Browse Rewards
            </a>
            <a href="/transactions" className="block p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-foreground">
              View Transactions
            </a>
            <a href="/fulfillment" className="block p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-foreground">
              Track Orders
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
