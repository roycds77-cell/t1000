"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  index?: number;
  sparkline?: number[];
}

export function MetricCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  index = 0,
  sparkline,
}: MetricCardProps) {
  const changeColor = {
    positive: "text-emerald-400",
    negative: "text-red-400",
    neutral: "text-muted-foreground",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        type: "spring",
        stiffness: 300,
        damping: 25,
      }}
      whileHover={{ scale: 1.02 }}
      className="glass glass-hover rounded-[24px] p-5 cursor-default"
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground tracking-wide uppercase">
            {title}
          </span>
          <span className="text-2xl font-semibold text-foreground tracking-tight">
            {value}
          </span>
          {change && (
            <span
              className={cn(
                "text-xs font-medium",
                changeColor[changeType]
              )}
            >
              {change}
            </span>
          )}
        </div>
        <div className="flex items-center justify-center w-10 h-10 rounded-[12px] bg-primary/10">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>
      {sparkline && sparkline.length > 0 && (
        <div className="mt-4 flex items-end gap-[3px] h-8">
          {sparkline.map((val, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-full bg-primary/30"
              initial={{ height: 0 }}
              animate={{ height: `${(val / Math.max(...sparkline)) * 100}%` }}
              transition={{
                delay: index * 0.08 + i * 0.02,
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
