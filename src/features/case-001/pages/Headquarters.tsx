import { motion } from "motion/react";
import { cases } from "../data/cases";
import { useGameStore } from "../store/gameStore";


export function Headquarters() {
  const selectedCaseId = useGameStore((state) => state.selectedCaseId);
  const progress = useGameStore((state) =>
    selectedCaseId ? state.progressByCase[selectedCaseId] : undefined
  );
  const openFactSheet = useGameStore((state) => state.openFactSheet);
  const openVariablePicker = useGameStore((state) => state.openVariablePicker);
  const openEffectExplorer = useGameStore((state) => state.openEffectExplorer);
  const openRegressionExplorer = useGameStore((state) => state.openRegressionExplorer);
  const openDecisionRoom = useGameStore((state) => state.openDecisionRoom);
  const gameCase = cases.find((item) => item.id === selectedCaseId);
  
  // Construct asset URL for MFE compatibility using import.meta.url
  const assetUrl = new URL('../assets/plot.svg', import.meta.url).href;

  if (!gameCase || !progress) {
    return (
      <main className="headquarters">
        <p>Investigation not found.</p>
      </main>
    );
  }

  return (
    <motion.main
      className="headquarters case-hub"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="hub-heading">
        <div>
          <span className="eyebrow">HEADQUARTERS</span>
           <h1 id="hub-case-tasks-title">{gameCase.title}</h1>
        </div>
      </div>

      <div className="hub-desk">
        <section className="hub-tasks" aria-labelledby="hub-case-tasks-title">
          <p>Aufgabe des Cases:</p>
          <br/>
          <div className="hub-tasks-list">
            <button className="hub-task-item" onClick={openFactSheet}>
              <span className="hub-task-number">1</span>
              <div className="hub-task-content">
                <h3>Lese das Fact Sheet</h3>
                <p>Das Thema Scheinkorrelation kompakt erklärt.</p>
              </div>
            </button>

            <button className="hub-task-item" onClick={openVariablePicker}>
              <span className="hub-task-number">2</span>
              <div className="hub-task-content">
                <h3>Erkunde die Daten</h3>
                <p>Simulierte Daten im Detail ansehen.</p>
              </div>
            </button>

            <button className="hub-task-item" onClick={openEffectExplorer}>
              <span className="hub-task-number">3</span>
              <div className="hub-task-content">
                <h3>Analysiere Zusammenhänge grafisch</h3>
                <p>Zusammenhänge und Korrelationen zwischen Variablen analysieren.</p>
              </div>
            </button>

            <button className="hub-task-item" onClick={openRegressionExplorer}>
              <span className="hub-task-number">4</span>
              <div className="hub-task-content">
                <h3>Teste die Konfundierung</h3>
                <p>Den Einfluss konfundierender Drittvariablen testen.</p>
              </div>
            </button>

            <button className="hub-task-item" onClick={openDecisionRoom}>
              <span className="hub-task-number">5</span>
              <div className="hub-task-content">
                <h3>Quiz</h3>
                <p>Prüfe das erworbene Wissen mit Quizfragen.</p>
              </div>
            </button>
          </div>
        </section>

        {gameCase.caseImage && gameCase.caseImage !== "NULL" && (
          <figure className="hub-case-image">
            <img
              src={assetUrl}
              alt={gameCase.title}
            />
          </figure>
        )}
      </div>

    </motion.main>
  );
}
