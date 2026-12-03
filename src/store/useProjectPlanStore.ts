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
      version: 2,
      migrate: (persistedState: any, version: number) => {
        if (version < 2) {
          return { phasesData: null };
        }
        return persistedState as ProjectPlanState;
      },
    }
  )
);
