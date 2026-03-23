import { create } from "zustand";

type RunData = {
  totalRunDistance: number;
  elapsedSeconds: number;
  pace: number;
  //   startedAt:string;
  //   endedAt:string;
};

type RunStore = {
  runData: RunData | null;
  setRunData: (data: RunData) => void;
  clearRunData: () => void;
};

export const useRunResult = create<RunStore>((set) => ({
  runData: null,
  setRunData: (data) => set({ runData: data }),
  clearRunData: () => set({ runData: null }),
}));
