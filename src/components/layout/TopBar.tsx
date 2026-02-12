import { CommandPalette } from "@/components/CommandPalette";
import { Bell } from "lucide-react";

export function TopBar() {
  return (
    <header className="h-16 border-b border-border bg-background/80 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <CommandPalette />
      </div>
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
        </button>
        <div className="w-8 h-8 rounded-full gradient-gold flex items-center justify-center text-xs font-bold text-primary-foreground">
          AR
        </div>
      </div>
    </header>
  );
}
