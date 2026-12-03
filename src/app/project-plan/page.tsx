"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock, ArrowRight, Pencil, Trash2 } from "lucide-react";
import { PptExportButton } from "@/components/PptExportButton";
import { ProjectAdviceApplet } from "@/components/ProjectAdviceApplet";
import { useTranslation } from "@/hooks/useTranslation";
import { useProjectPlanStore, Phase } from "@/store/useProjectPlanStore";

export default function ProjectPlanPage() {
  const { t, lang } = useTranslation();
  const { phasesData, setPhasesData } = useProjectPlanStore();
  const [mounted, setMounted] = useState(false);

  // Initialize phases from translations
  const getInitialPhases = (): Phase[] => {
    return t.projectPlan.phases.map((phase: any, index: number) => ({
      title: phase.title,
      status: (index === 0 ? "in-progress" : "pending") as Phase["status"],
      tasks: phase.tasks.map((taskName: string, tIndex: number) => ({
        name: taskName,
        status: (index === 0 && tIndex === 0 ? "active" : "pending") as "done" | "active" | "pending"
      }))
    }));
  };

  useEffect(() => {
    setMounted(true);
    if (!phasesData) {
      setPhasesData(getInitialPhases());
    }
  }, [phasesData, setPhasesData]);

  const handleResetPlan = () => {
    if (window.confirm(t.projectPlan.confirmReset || "Reset project plan to default Egyptian ground-up construction phases?")) {
      setPhasesData(getInitialPhases());
    }
  };

  if (!mounted || !phasesData) return null;

  const handleAddTask = (phaseIndex: number) => {
    const taskName = window.prompt(t.projectPlan.enterNewTask);
    if (taskName && taskName.trim()) {
      const newPhases = [...phasesData];
      newPhases[phaseIndex].tasks.push({ name: taskName, status: "pending" });
      setPhasesData(newPhases);
    }
  };

  const toggleTaskStatus = (phaseIndex: number, taskIndex: number) => {
    const newPhases = [...phasesData];
    const task = newPhases[phaseIndex].tasks[taskIndex];
    if (task.status === 'pending') task.status = 'active';
    else if (task.status === 'active') task.status = 'done';
    else task.status = 'pending';
    setPhasesData(newPhases);
  };

  const handleEditTask = (phaseIndex: number, taskIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const currentName = phasesData[phaseIndex].tasks[taskIndex].name;
    const newName = window.prompt(t.projectPlan.editTask, currentName);
    if (newName && newName.trim() && newName !== currentName) {
      const newPhases = [...phasesData];
      newPhases[phaseIndex].tasks[taskIndex].name = newName.trim();
      setPhasesData(newPhases);
    }
  };

  const handleDeleteTask = (phaseIndex: number, taskIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(t.projectPlan.confirmDelete)) {
      const newPhases = [...phasesData];
      newPhases[phaseIndex].tasks.splice(taskIndex, 1);
      setPhasesData(newPhases);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-gradient">{t.projectPlan.title}</h1>
          <p className="text-foreground/70">{t.projectPlan.subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleResetPlan}
            className="px-4 py-2 glass rounded-lg text-xs font-bold uppercase tracking-wider text-foreground/70 hover:text-neon-blue hover:border-neon-blue/40 border border-white/10 transition-colors cursor-pointer"
          >
            {t.projectPlan.resetPlan || "Reset Default Plan"}
          </button>
          <PptExportButton title={t.projectPlan.title} data={phasesData} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {phasesData.map((phase, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass p-8 rounded-2xl border ${
              phase.status === 'in-progress' ? 'border-neon-blue shadow-[0_0_20px_rgba(0,212,255,0.1)]' : 'border-white/10'
            }`}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">{t.projectPlan.phases[i]?.title || phase.title}</h2>
              {phase.status === 'completed' && <CheckCircle2 className="w-6 h-6 text-cyber-green" />}
              {phase.status === 'in-progress' && <div className="w-3 h-3 rounded-full bg-neon-blue animate-ping" />}
            </div>

            <div className="space-y-6 relative">
              <div className="absolute left-2.5 top-2 bottom-2 w-px bg-white/10"></div>
              
              {phase.tasks.map((task: any, j: number) => (
                <div 
                  key={j} 
                  className="flex items-start justify-between relative z-10 hover:bg-white/5 p-2 -ml-2 rounded-lg transition-colors group"
                >
                  <div 
                    className="flex items-start cursor-pointer flex-1"
                    onClick={() => toggleTaskStatus(i, j)}
                  >
                    <div className="bg-background rounded-full mt-1 shrink-0">
                      {task.status === 'done' && <CheckCircle2 className="w-5 h-5 text-cyber-green" />}
                      {task.status === 'active' && <Clock className="w-5 h-5 text-neon-blue animate-pulse" />}
                      {task.status === 'pending' && <Circle className="w-5 h-5 text-foreground/30" />}
                    </div>
                    <div className="mx-4">
                      <p className={`font-medium select-none ${
                        task.status === 'done' ? 'text-foreground/50 line-through' :
                        task.status === 'active' ? 'text-neon-blue' : 'text-foreground/80'
                      }`}>
                        {task.name}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity mx-2 shrink-0">
                    <button 
                      onClick={(e) => handleEditTask(i, j, e)}
                      className="p-1.5 text-foreground/50 hover:text-neon-blue glass rounded-md transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={(e) => handleDeleteTask(i, j, e)}
                      className="p-1.5 text-foreground/50 hover:text-red-500 glass rounded-md transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={() => handleAddTask(i)}
              className="mt-8 w-full py-3 glass rounded-xl flex items-center justify-center hover:bg-white/5 transition-colors text-sm font-bold"
            >
              {t.projectPlan.addNewTask} <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
            </button>
          </motion.div>
        ))}
      </div>
      <ProjectAdviceApplet phases={phasesData} />
    </div>
  );
}
