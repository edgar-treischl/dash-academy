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
const createSafeStorage = (): Storage => {
  return {
    getItem: (name: string) => {
      try {
        const item = localStorage?.getItem(name);
        return item;
      } catch (error) {
        console.warn(`localStorage access denied for "${name}":`, error);
        return null;
      }
    },
    setItem: (name: string, value: string) => {
      try {
        localStorage?.setItem(name, value);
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
    clear: () => {
      try {
        localStorage?.clear();
      } catch (error) {
        console.warn(`localStorage clear denied:`, error);
      }
    },
    key: (index: number) => {
      try {
        return localStorage?.key(index) ?? null;
      } catch (error) {
        console.warn(`localStorage key access denied:`, error);
        return null;
      }
    },
    length: 0,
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
      storage: createSafeStorage(),
      partialize: (state) => ({ progressByCase: state.progressByCase }),
    },
  ),
);
