import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Task {
  name: string;
  status: "done" | "active" | "pending";
}

export interface Phase {
  title: string;
  status: "completed" | "in-progress" | "pending";
  tasks: Task[];
}

interface ProjectPlanState {
  phasesData: Phase[] | null;
  setPhasesData: (data: Phase[]) => void;
}

export const useProjectPlanStore = create<ProjectPlanState>()(
  persist(
    (set) => ({
      phasesData: null,
      setPhasesData: (data) => set({ phasesData: data }),
    }),
    {
      name: "bellvie-project-plan-storage",
    }
  )
);
