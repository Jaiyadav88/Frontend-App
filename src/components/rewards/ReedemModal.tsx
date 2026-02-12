import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CheckCircle2, Loader2, Gift } from "lucide-react";
import type { RewardItem } from "@/types/api";
import { useToast } from "@/hooks/use-toast";

interface RedeemModalProps {
  reward: RewardItem;
  open: boolean;
  onClose: () => void;
  userPoints: number;
}

export function RedeemModal({ reward, open, onClose, userPoints }: RedeemModalProps) {
  const [step, setStep] = useState<"confirm" | "processing" | "success">("confirm");
  const { toast } = useToast();

  const handleRedeem = async () => {
    setStep("processing");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 2000));
    setStep("success");
    toast({
      title: "Reward Redeemed! 🎉",
      description: `You've successfully redeemed ${reward.name}`,
    });
  };

  const handleClose = () => {
    setStep("confirm");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <AnimatePresence mode="wait">
          {step === "confirm" && (
            <motion.div key="confirm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-primary" />
                  Confirm Redemption
                </DialogTitle>
                <DialogDescription>Review your redemption details</DialogDescription>
              </DialogHeader>
              <div className="mt-4 space-y-4">
                <div className="glass-card rounded-lg p-4">
                  <h4 className="font-semibold text-foreground">{reward.name}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{reward.description}</p>
                </div>
                <div className="flex justify-between items-center py-3 border-t border-border">
                  <span className="text-sm text-muted-foreground">Cost</span>
                  <span className="font-bold text-foreground">{reward.pointsCost.toLocaleString()} pts</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">Remaining Balance</span>
                  <span className="font-medium text-foreground">{(userPoints - reward.pointsCost).toLocaleString()} pts</span>
                </div>
                <div className="flex gap-3">
                  <button onClick={handleClose} className="flex-1 px-4 py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors">
                    Cancel
                  </button>
                  <button onClick={handleRedeem} className="flex-1 px-4 py-2.5 rounded-lg gradient-gold text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                    Confirm Redeem
                  </button>
                </div>
              </div>
            </motion.div>
          )}
          {step === "processing" && (
            <motion.div key="processing" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-12">
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="font-semibold text-foreground">Processing your redemption...</p>
              <p className="text-sm text-muted-foreground mt-1">This may take a moment</p>
            </motion.div>
          )}
          {step === "success" && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-12">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 12 }}>
                <CheckCircle2 className="w-16 h-16 text-success mb-4" />
              </motion.div>
              <p className="font-semibold text-lg text-foreground">Redemption Successful!</p>
              <p className="text-sm text-muted-foreground mt-1">{reward.name} is on its way</p>
              <button onClick={handleClose} className="mt-6 px-6 py-2.5 rounded-lg gradient-gold text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                Done
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
