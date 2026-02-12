import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingCart, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RewardItem } from "@/types/api";
import { Badge } from "@/components/ui/badge";
import { RedeemModal } from "./RedeemModal";

interface RewardCardProps {
  reward: RewardItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onView?: (id: string) => void;
  userPoints?: number;
}

export function RewardCard({ reward, isFavorite, onToggleFavorite, onView, userPoints = 12450 }: RewardCardProps) {
  const [showRedeem, setShowRedeem] = useState(false);
  const canAfford = userPoints >= reward.pointsCost;

  const categoryColors: Record<string, string> = {
    "Gift Cards": "bg-info/10 text-info",
    "Entertainment": "bg-primary/10 text-primary",
    "Merchandise": "bg-success/10 text-success",
    "Electronics": "bg-chart-4/10 text-chart-4",
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="glass-card-elevated rounded-xl overflow-hidden group"
      >
        <div className="h-40 gradient-hero relative flex items-center justify-center">
          <ShoppingCart className="w-12 h-12 text-muted-foreground/20" />
          <button
            onClick={() => onToggleFavorite(reward.rewardId)}
            className="absolute top-3 right-3 p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 transition-colors"
          >
            <Heart className={cn("w-4 h-4", isFavorite ? "fill-primary text-primary" : "text-foreground/60")} />
          </button>
          {!reward.available && (
            <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center">
              <span className="text-sm font-medium text-muted-foreground">Out of Stock</span>
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-sm text-foreground line-clamp-1">{reward.name}</h3>
            <Badge variant="secondary" className={cn("text-[10px] shrink-0", categoryColors[reward.category])}>
              {reward.category}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{reward.description}</p>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-foreground">{reward.pointsCost.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground ml-1">pts</span>
            </div>
            <div className="flex gap-1">
              {onView && (
                <button
                  onClick={() => onView(reward.rewardId)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <Eye className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
              <button
                onClick={() => reward.available && canAfford && setShowRedeem(true)}
                disabled={!reward.available || !canAfford}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  reward.available && canAfford
                    ? "gradient-gold text-primary-foreground hover:opacity-90"
                    : "bg-muted text-muted-foreground cursor-not-allowed"
                )}
              >
                {!reward.available ? "Unavailable" : !canAfford ? "Not enough pts" : "Redeem"}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <RedeemModal
        reward={reward}
        open={showRedeem}
        onClose={() => setShowRedeem(false)}
        userPoints={userPoints}
      />
    </>
  );
}
