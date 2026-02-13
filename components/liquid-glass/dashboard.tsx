"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Briefcase,
  CheckSquare,
  Users,
  Search,
  Bell,
  Sparkles,
} from "lucide-react";
import { FloatingDock } from "./floating-dock";
import { MetricCard } from "./metric-card";
import { ProjectList, type Project } from "./project-list";
import { DetailPanel } from "./detail-panel";
import { ActivityChart } from "./activity-chart";
import { TeamGrid } from "./team-grid";

const projects: Project[] = [
  {
    id: "1",
    name: "Nova Design System",
    description: "Component library for the next-gen product suite",
    status: "active",
    progress: 72,
    team: ["Alex Kim", "Sarah Chen", "Emily Park"],
    dueDate: "Mar 15, 2026",
    tasks: { total: 24, completed: 17 },
    priority: "high",
  },
  {
    id: "2",
    name: "Cloud Migration",
    description: "Infrastructure migration to multi-region cloud",
    status: "at-risk",
    progress: 45,
    team: ["Marcus Lee", "David Wu"],
    dueDate: "Apr 1, 2026",
    tasks: { total: 18, completed: 8 },
    priority: "high",
  },
  {
    id: "3",
    name: "Mobile App v3",
    description: "Cross-platform mobile rewrite with Spatial UI",
    status: "active",
    progress: 58,
    team: ["Sarah Chen", "Mia Johnson", "Alex Kim"],
    dueDate: "May 20, 2026",
    tasks: { total: 32, completed: 19 },
    priority: "medium",
  },
  {
    id: "4",
    name: "Analytics Dashboard",
    description: "Real-time metrics and reporting pipeline",
    status: "completed",
    progress: 100,
    team: ["David Wu", "Marcus Lee"],
    dueDate: "Feb 1, 2026",
    tasks: { total: 14, completed: 14 },
    priority: "low",
  },
  {
    id: "5",
    name: "AI Assistant Integration",
    description: "Natural language interface for product workflows",
    status: "planning",
    progress: 15,
    team: ["Alex Kim", "Emily Park", "Mia Johnson", "Marcus Lee"],
    dueDate: "Jun 30, 2026",
    tasks: { total: 20, completed: 3 },
    priority: "medium",
  },
];

const metrics = [
  {
    title: "Active Projects",
    value: "12",
    change: "+2 this week",
    changeType: "positive" as const,
    icon: Briefcase,
    sparkline: [4, 6, 5, 8, 7, 9, 12],
  },
  {
    title: "Tasks Completed",
    value: "284",
    change: "+18% vs last week",
    changeType: "positive" as const,
    icon: CheckSquare,
    sparkline: [20, 25, 22, 30, 28, 35, 40],
  },
  {
    title: "Team Members",
    value: "24",
    change: "3 online now",
    changeType: "neutral" as const,
    icon: Users,
    sparkline: [18, 19, 20, 21, 22, 23, 24],
  },
  {
    title: "Sprint Velocity",
    value: "94",
    change: "+12 points",
    changeType: "positive" as const,
    icon: Activity,
    sparkline: [60, 65, 72, 78, 82, 88, 94],
  },
];

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const selected = projects.find((p) => p.id === selectedProject) ?? null;

  return (
    <div className="relative min-h-screen mesh-bg">
      {/* Ambient overlay */}
      <div className="fixed inset-0 bg-[#0b1120]/60 pointer-events-none" />

      <FloatingDock activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="relative z-10 lg:pl-24 pb-28 lg:pb-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="flex items-center justify-between px-6 pt-6 pb-4"
        >
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl font-bold text-foreground tracking-tight text-balance"
            >
              Good morning, Alex
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="text-sm text-muted-foreground mt-0.5"
            >
              Here is your project overview for today
            </motion.p>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="hidden md:flex items-center gap-2 glass rounded-full px-4 py-2"
            >
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search projects..."
                className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none w-40"
                aria-label="Search projects"
              />
            </motion.div>
            {/* Notification */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex items-center justify-center w-10 h-10 rounded-full glass hover:bg-white/10 transition-colors text-muted-foreground"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-sky-400" />
            </motion.button>
            {/* Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-sm font-semibold text-primary cursor-pointer"
            >
              AK
            </motion.div>
          </div>
        </motion.header>

        <div className="px-6">
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Metrics Bento Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  {metrics.map((metric, i) => (
                    <MetricCard
                      key={metric.title}
                      {...metric}
                      index={i}
                    />
                  ))}
                </div>

                {/* Main Content: Projects + Detail */}
                <div className="grid lg:grid-cols-5 gap-6 mb-6">
                  {/* Projects List */}
                  <div
                    className={
                      selected ? "lg:col-span-3" : "lg:col-span-5"
                    }
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.3,
                        type: "spring",
                        stiffness: 300,
                        damping: 25,
                      }}
                      className="glass rounded-[32px] p-6"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-primary" />
                          <h2 className="text-sm font-semibold text-foreground">
                            Projects
                          </h2>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {projects.length} total
                        </span>
                      </div>
                      <ProjectList
                        projects={projects}
                        selectedId={selectedProject}
                        onSelect={(id) =>
                          setSelectedProject(
                            selectedProject === id ? null : id
                          )
                        }
                      />
                    </motion.div>
                  </div>

                  {/* Detail Panel */}
                  {selected && (
                    <div className="lg:col-span-2">
                      <DetailPanel
                        project={selected}
                        onClose={() => setSelectedProject(null)}
                      />
                    </div>
                  )}
                </div>

                {/* Bottom Row: Chart + Team */}
                <div className="grid lg:grid-cols-2 gap-6">
                  <ActivityChart />
                  <TeamGrid />
                </div>
              </motion.div>
            )}

            {activeTab === "projects" && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="glass rounded-[32px] p-6"
              >
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  All Projects
                </h2>
                <ProjectList
                  projects={projects}
                  selectedId={selectedProject}
                  onSelect={(id) =>
                    setSelectedProject(selectedProject === id ? null : id)
                  }
                />
              </motion.div>
            )}

            {activeTab === "team" && (
              <motion.div
                key="team"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <TeamGrid />
              </motion.div>
            )}

            {activeTab === "analytics" && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {metrics.map((metric, i) => (
                    <MetricCard key={metric.title} {...metric} index={i} />
                  ))}
                </div>
                <ActivityChart />
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="glass rounded-[32px] p-8 max-w-2xl"
              >
                <h2 className="text-lg font-semibold text-foreground mb-6">
                  Settings
                </h2>
                <div className="flex flex-col gap-4">
                  {[
                    {
                      label: "Display Name",
                      placeholder: "Alex Kim",
                      type: "text",
                    },
                    {
                      label: "Email",
                      placeholder: "alex@company.com",
                      type: "email",
                    },
                    {
                      label: "Role",
                      placeholder: "Lead Engineer",
                      type: "text",
                    },
                  ].map((field, i) => (
                    <motion.div
                      key={field.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex flex-col gap-1.5"
                    >
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        className="glass-input rounded-[12px] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none transition-all duration-200"
                      />
                    </motion.div>
                  ))}
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-2 rounded-full bg-primary/90 hover:bg-primary text-primary-foreground font-medium text-sm py-3 px-6 transition-colors w-fit"
                  >
                    Save Changes
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
