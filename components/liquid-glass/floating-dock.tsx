"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  BarChart3,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { id: "projects", icon: FolderKanban, label: "Projects" },
  { id: "team", icon: Users, label: "Team" },
  { id: "analytics", icon: BarChart3, label: "Analytics" },
  { id: "settings", icon: Settings, label: "Settings" },
];

interface FloatingDockProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function FloatingDock({ activeTab, onTabChange }: FloatingDockProps) {
  return (
    <>
      {/* Desktop: Left sidebar dock */}
      <motion.nav
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.2 }}
        className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-2 glass-strong rounded-[28px] p-3"
        role="navigation"
        aria-label="Main navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "relative flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-200",
                "hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="dock-active-desktop"
                    className="absolute inset-0 bg-primary/15 rounded-full"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
              </AnimatePresence>
              <Icon className="w-5 h-5 relative z-10" />
            </motion.button>
          );
        })}
      </motion.nav>

      {/* Mobile: Bottom floating dock */}
      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.3 }}
        className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 glass-strong rounded-full px-3 py-2"
        role="navigation"
        aria-label="Main navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "relative flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-200",
                "hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="dock-active-mobile"
                    className="absolute inset-0 bg-primary/15 rounded-full"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
              </AnimatePresence>
              <Icon className="w-5 h-5 relative z-10" />
            </motion.button>
          );
        })}
      </motion.nav>
    </>
  );
}
