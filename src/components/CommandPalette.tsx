import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command } from "lucide-react";

export function CommandPalette() {
  const [open, setOpen] = useState(false);

  // Listen for keyboard shortcut
  useCallback(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const commands = [
    { label: "Dashboard", shortcut: "D", action: () => window.location.href = "/" },
    { label: "Rewards", shortcut: "R", action: () => window.location.href = "/rewards" },
    { label: "Transactions", shortcut: "T", action: () => window.location.href = "/transactions" },
    { label: "Fulfillment", shortcut: "F", action: () => window.location.href = "/fulfillment" },
  ];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-sm text-muted-foreground"
      >
        <Search className="w-4 h-4" />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="ml-auto hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded bg-background text-xs">
          <Command className="w-3 h-3" /> K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/3 left-1/2 -translate-x-1/2 z-50 w-full max-w-md"
            >
              <div className="glass-card-elevated rounded-xl overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search commands..."
                    className="flex-1 bg-transparent outline-none text-foreground"
                    autoFocus
                  />
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {commands.map((cmd, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        cmd.action();
                        setOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors border-b border-border/50 last:border-b-0"
                    >
                      <span className="text-foreground">{cmd.label}</span>
                      <kbd className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">{cmd.shortcut}</kbd>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
