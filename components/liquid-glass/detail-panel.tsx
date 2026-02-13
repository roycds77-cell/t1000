"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  X,
  Calendar,
  Users,
  CheckCircle2,
  Circle,
  Clock,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import type { Project } from "./project-list";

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

interface DetailPanelProps {
  project: Project | null;
  onClose: () => void;
}

const taskItems = [
  { label: "Define project scope and objectives", done: true },
  { label: "Create wireframes and prototypes", done: true },
  { label: "Design system component library", done: true },
  { label: "Implement core API endpoints", done: false },
  { label: "Set up CI/CD pipeline", done: false },
  { label: "User acceptance testing", done: false },
];

export function DetailPanel({ project, onClose }: DetailPanelProps) {
  return (
    <AnimatePresence mode="wait">
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, x: 30, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 30, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="glass-strong rounded-[32px] p-6 h-fit lg:sticky lg:top-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {project.name}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {project.description}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Close detail panel"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Status & Meta */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {(() => {
              const status = statusConfig[project.status];
              const StatusIcon = status.icon;
              return (
                <div className="glass-subtle rounded-[16px] p-3">
                  <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    Status
                  </div>
                  <div
                    className={cn("flex items-center gap-1.5", status.color)}
                  >
                    <StatusIcon className="w-4 h-4" />
                    <span className="text-sm font-medium">{status.label}</span>
                  </div>
                </div>
              );
            })()}
            <div className="glass-subtle rounded-[16px] p-3">
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                Due Date
              </div>
              <div className="flex items-center gap-1.5 text-foreground">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{project.dueDate}</span>
              </div>
            </div>
            <div className="glass-subtle rounded-[16px] p-3">
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                Team
              </div>
              <div className="flex items-center gap-1.5 text-foreground">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">
                  {project.team.length} members
                </span>
              </div>
            </div>
            <div className="glass-subtle rounded-[16px] p-3">
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                Progress
              </div>
              <div className="flex items-center gap-1.5 text-foreground">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">
                  {project.progress}%
                </span>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary"
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Team avatars */}
          <div className="mb-6">
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Team Members
            </h3>
            <div className="flex items-center -space-x-2">
              {project.team.map((member, i) => (
                <motion.div
                  key={member}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="w-9 h-9 rounded-full glass flex items-center justify-center text-xs font-semibold text-foreground ring-2 ring-background/50"
                  title={member}
                >
                  {member
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Task checklist */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Tasks
            </h3>
            <div className="flex flex-col gap-2">
              {taskItems.map((task, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 py-1.5"
                >
                  {task.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground/50 shrink-0" />
                  )}
                  <span
                    className={cn(
                      "text-sm",
                      task.done
                        ? "text-muted-foreground line-through"
                        : "text-foreground"
                    )}
                  >
                    {task.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
