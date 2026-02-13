"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "strong" | "subtle";
  radius?: "4xl" | "3xl" | "2xl" | "xl";
  noPadding?: boolean;
}

export function GlassCard({
  children,
  className,
  variant = "default",
  radius = "4xl",
  noPadding = false,
  ...props
}: GlassCardProps) {
  const variantClasses = {
    default: "glass glass-hover",
    strong: "glass-strong",
    subtle: "glass-subtle",
  };

  const radiusClasses = {
    "4xl": "rounded-[32px]",
    "3xl": "rounded-[24px]",
    "2xl": "rounded-[20px]",
    xl: "rounded-[16px]",
  };

  return (
    <motion.div
      className={cn(
        variantClasses[variant],
        radiusClasses[radius],
        !noPadding && "p-6",
        "transition-all duration-300",
        className
      )}
      whileHover={{ scale: 1.015 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
