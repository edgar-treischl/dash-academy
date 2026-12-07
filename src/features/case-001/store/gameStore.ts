import { create } from "zustand";
import { persist } from "zustand/middleware";

type GameScreen = "headquarters" | "fact-sheet" | "data-explorer" | "effect-explorer" | "regression-explorer" | "decision-room";
type DecisionAnswer = { answer: string; isCorrect: boolean; attempts: number };
type CaseProgress = { decisionAnswers: Record<string, DecisionAnswer> };

const caseId = "confounding_school_education";

interface GameState {
  selectedCaseId: string;
  currentScreen: GameScreen;
  progressByCase: Record<string, CaseProgress>;
  returnToHeadquarters: () => void;
  openFactSheet: () => void;
  openVariablePicker: () => void;
  openEffectExplorer: () => void;
  openRegressionExplorer: () => void;
  openDecisionRoom: () => void;
  recordDecisionAnswer: (questionId: string, answer: string, isCorrect: boolean) => void;
  resetDecisionAnswers: () => void;
}

// Wrap localStorage access to handle MFE context issues
const createSafeStorage = () => {
  return {
    getItem: (name: string) => {
      try {
        const item = localStorage?.getItem(name);
        if (!item) return null;
        return JSON.parse(item);
      } catch (error) {
        console.warn(`localStorage access denied for "${name}":`, error);
        return null;
      }
    },
    setItem: (name: string, value: unknown) => {
      try {
        localStorage?.setItem(name, JSON.stringify(value));
      } catch (error) {
        console.warn(`localStorage write denied for "${name}":`, error);
      }
    },
    removeItem: (name: string) => {
      try {
        localStorage?.removeItem(name);
      } catch (error) {
        console.warn(`localStorage delete denied for "${name}":`, error);
      }
    },
  };
};

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      selectedCaseId: caseId,
      currentScreen: "headquarters",
      progressByCase: { [caseId]: { decisionAnswers: {} } },
      returnToHeadquarters: () => set({ currentScreen: "headquarters" }),
      openFactSheet: () => set({ currentScreen: "fact-sheet" }),
      openVariablePicker: () => set({ currentScreen: "data-explorer" }),
      openEffectExplorer: () => set({ currentScreen: "effect-explorer" }),
      openRegressionExplorer: () => set({ currentScreen: "regression-explorer" }),
      openDecisionRoom: () => set({ currentScreen: "decision-room" }),
      recordDecisionAnswer: (questionId, answer, isCorrect) =>
        set((state) => {
          const progress = state.progressByCase[caseId];
          return {
            progressByCase: {
              ...state.progressByCase,
              [caseId]: {
                ...progress,
                decisionAnswers: {
                  ...progress.decisionAnswers,
                  [questionId]: {
                    answer,
                    isCorrect,
                    attempts: (progress.decisionAnswers[questionId]?.attempts ?? 0) + 1,
                  },
                },
              },
            },
          };
        }),
      resetDecisionAnswers: () =>
        set((state) => ({
          progressByCase: { ...state.progressByCase, [caseId]: { decisionAnswers: {} } },
        })),
    }),
    {
      name: "dash-academy-case-001",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      storage: createSafeStorage() as any,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      partialize: (state) => ({ progressByCase: state.progressByCase }) as any,
    },
  ),
);
