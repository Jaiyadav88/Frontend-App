import { cn } from "@/lib/utils";
import type { Transaction } from "@/types/api";
import { ArrowUpRight, ArrowDownRight, Gift, Zap } from "lucide-react";

interface TransactionRowProps {
  transaction: Transaction;
}

const typeConfig = {
  earn: { icon: ArrowUpRight, color: "text-success", bg: "bg-success/10", label: "Earned" },
  redeem: { icon: ArrowDownRight, color: "text-primary", bg: "bg-primary/10", label: "Redeemed" },
  bonus: { icon: Gift, color: "text-info", bg: "bg-info/10", label: "Bonus" },
  adjustment: { icon: Zap, color: "text-warning", bg: "bg-warning/10", label: "Adjustment" },
};

export function TransactionRow({ transaction }: TransactionRowProps) {
  const config = typeConfig[transaction.type];
  const Icon = config.icon;

  return (
    <div className="flex items-center gap-4 py-3 px-4 hover:bg-muted/30 rounded-lg transition-colors">
      <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", config.bg)}>
        <Icon className={cn("w-4 h-4", config.color)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{transaction.description}</p>
        <p className="text-xs text-muted-foreground">{new Date(transaction.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
      </div>
      <div className="text-right">
        <p className={cn("text-sm font-semibold", transaction.points > 0 ? "text-success" : "text-foreground")}>
          {transaction.points > 0 ? "+" : ""}{transaction.points.toLocaleString()}
        </p>
        <p className="text-[10px] text-muted-foreground uppercase">{config.label}</p>
      </div>
    </div>
  );
}
