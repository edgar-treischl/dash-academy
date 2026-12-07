import { AnimatePresence } from "motion/react";
import { useRef } from "react";
import ScrollToTop from "../../components/ScrollToTop";
import { Headquarters } from "./pages/Headquarters";
import { FactSheet } from "./pages/FactSheetPage";
import { DataExplorer } from "./pages/DataExplorer";
import { EffectExplorer } from "./pages/EffectExplorer";
import { RegressionExplorer } from "./pages/RegressionExplorer";
import { DecisionRoom } from "./pages/DecisionRoom";
import { useGameStore } from "./store/gameStore";
import "./case-001.css";

export default function Case001Page() {
  try {
    const currentScreen = useGameStore((state) => state.currentScreen);
    const caseRef = useRef<HTMLDivElement>(null);

    return (
      <div className="game-shell" ref={caseRef}>
        <ScrollToTop contentRef={caseRef} resetKey={currentScreen} />
        <AnimatePresence mode="wait">
          {currentScreen === "headquarters" && <Headquarters key="headquarters" />}
          {currentScreen === "fact-sheet" && <FactSheet key="fact-sheet" />}
          {currentScreen === "data-explorer" && <DataExplorer key="data-explorer" />}
          {currentScreen === "effect-explorer" && <EffectExplorer key="effect-explorer" />}
          {currentScreen === "regression-explorer" && <RegressionExplorer key="regression-explorer" />}
          {currentScreen === "decision-room" && <DecisionRoom key="decision-room" />}
        </AnimatePresence>
      </div>
    );
  } catch (error) {
    throw new Error(
      `Failed to initialize Case001Page: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}
