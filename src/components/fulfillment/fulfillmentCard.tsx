import { cn } from "@/lib/utils";
import type { Fulfillment } from "@/types/api";
import { Package, Truck, CheckCircle2, Clock, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const statusConfig = {
  pending: { icon: Clock, color: "text-muted-foreground", badge: "bg-muted text-muted-foreground" },
  processing: { icon: Package, color: "text-info", badge: "bg-info/10 text-info" },
  shipped: { icon: Truck, color: "text-primary", badge: "bg-primary/10 text-primary" },
  delivered: { icon: CheckCircle2, color: "text-success", badge: "bg-success/10 text-success" },
  cancelled: { icon: XCircle, color: "text-destructive", badge: "bg-destructive/10 text-destructive" },
};

interface FulfillmentCardProps {
  fulfillment: Fulfillment;
}

export function FulfillmentCard({ fulfillment }: FulfillmentCardProps) {
  const config = statusConfig[fulfillment.status];
  const Icon = config.icon;

  return (
    <div className="glass-card rounded-xl p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-3">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-muted/50")}>
          <Icon className={cn("w-5 h-5", config.color)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-semibold text-sm text-foreground">{fulfillment.rewardName}</h4>
            <Badge variant="secondary" className={cn("text-[10px] shrink-0", config.badge)}>
              {fulfillment.status}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Order #{fulfillment.id}</p>
          {fulfillment.trackingNumber && (
            <p className="text-xs text-muted-foreground mt-1">Tracking: {fulfillment.trackingNumber}</p>
          )}
          <p className="text-xs text-muted-foreground mt-2">
            {new Date(fulfillment.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </p>
        </div>
      </div>
    </div>
  );
}
