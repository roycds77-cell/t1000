"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Circle,
  ArrowRight,
} from "lucide-react";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "completed" | "at-risk" | "planning";
  progress: number;
  team: string[];
  dueDate: string;
  tasks: { total: number; completed: number };
  priority: "high" | "medium" | "low";
}

const statusConfig = {
  active: {
    icon: Clock,
    color: "text-sky-400",
    bg: "bg-sky-400/10",
    label: "Active",
  },
  completed: {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    label: "Completed",
  },
  "at-risk": {
    icon: AlertCircle,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    label: "At Risk",
  },
  planning: {
    icon: Circle,
    color: "text-muted-foreground",
    bg: "bg-white/5",
    label: "Planning",
  },
};

const priorityColors = {
  high: "bg-red-400/20 text-red-300",
  medium: "bg-amber-400/20 text-amber-300",
  low: "bg-emerald-400/20 text-emerald-300",
};

interface ProjectListProps {
  projects: Project[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function ProjectList({
  projects,
  selectedId,
  onSelect,
}: ProjectListProps) {
  return (
    <div className="flex flex-col gap-3">
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => {
          const status = statusConfig[project.status];
          const StatusIcon = status.icon;
          const isSelected = selectedId === project.id;

          return (
            <motion.button
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                delay: index * 0.05,
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelect(project.id)}
              className={cn(
                "w-full text-left rounded-[20px] p-4 transition-all duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                isSelected
                  ? "glass-strong border-primary/20"
                  : "glass glass-hover"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-foreground truncate">
                      {project.name}
                    </h3>
                    <span
                      className={cn(
                        "shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full uppercase tracking-wider",
                        priorityColors[project.priority]
                      )}
                    >
                      {project.priority}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <div
                      className={cn(
                        "flex items-center gap-1 text-xs",
                        status.color
                      )}
                    >
                      <StatusIcon className="w-3 h-3" />
                      <span>{status.label}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {project.tasks.completed}/{project.tasks.total} tasks
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-2.5 h-1 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-primary/60"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${project.progress}%`,
                      }}
                      transition={{
                        delay: index * 0.05 + 0.2,
                        duration: 0.8,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </div>
                <ArrowRight
                  className={cn(
                    "w-4 h-4 shrink-0 transition-transform duration-200",
                    isSelected
                      ? "text-primary translate-x-0"
                      : "text-muted-foreground -translate-x-1 opacity-0 group-hover:opacity-100"
                  )}
                />
              </div>
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
