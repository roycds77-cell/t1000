"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TeamMember {
  name: string;
  role: string;
  status: "online" | "away" | "offline";
  tasks: number;
}

const teamMembers: TeamMember[] = [
  { name: "Alex Kim", role: "Lead Engineer", status: "online", tasks: 12 },
  { name: "Sarah Chen", role: "Designer", status: "online", tasks: 8 },
  { name: "Marcus Lee", role: "Backend Dev", status: "away", tasks: 15 },
  { name: "Emily Park", role: "PM", status: "online", tasks: 6 },
  { name: "David Wu", role: "Frontend Dev", status: "offline", tasks: 10 },
  { name: "Mia Johnson", role: "QA Engineer", status: "online", tasks: 9 },
];

const statusColors = {
  online: "bg-emerald-400",
  away: "bg-amber-400",
  offline: "bg-muted-foreground/40",
};

export function TeamGrid() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 25 }}
      className="glass glass-hover rounded-[32px] p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-4">
        Team Overview
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {teamMembers.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.5 + i * 0.06,
              type: "spring",
              stiffness: 300,
              damping: 25,
            }}
            whileHover={{ scale: 1.03 }}
            className="glass-subtle rounded-[16px] p-3 flex flex-col items-center gap-2 cursor-default"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-[#0b1120]",
                  statusColors[member.status]
                )}
              />
            </div>
            <div className="text-center">
              <p className="text-xs font-medium text-foreground truncate max-w-full">
                {member.name}
              </p>
              <p className="text-[10px] text-muted-foreground">{member.role}</p>
            </div>
            <span className="text-[10px] text-muted-foreground">
              {member.tasks} tasks
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
