
import { useState } from "react";
import { ArrowLeft, BarChart3 } from "lucide-react";
import { motion } from "motion/react";
import CaseIntroButton from "../CaseIntroButton";

import { HistogramComponent } from "../components/investigation/HistogramComponent";
import { BoxplotComponent } from "../components/investigation/BoxplotComponent";
import { variables, variableLabels, variableUnits, type VariableId } from "../components/investigation/variables";
import { datasets } from "../data/datasets";
import { cases } from "../data/cases";
import { useGameStore } from "../store/gameStore";

export function DataExplorer() {
  const selectedCaseId = useGameStore((state) => state.selectedCaseId);
  const returnToHeadquarters = useGameStore((state) => state.returnToHeadquarters);
  const openEffectExplorer = useGameStore((state) => state.openEffectExplorer);
  const gameCase = cases.find((item) => item.id === selectedCaseId);
  const dataset = datasets.find((item) => item.id === gameCase?.datasetId);

  const [selectedVariable, setSelectedVariable] = useState<VariableId>("digital_devices");

  if (!gameCase || !selectedCaseId) {
    return (
      <main className="headquarters">
        <button className="back-button" onClick={returnToHeadquarters}>
          <ArrowLeft size={16} /> ZURÜCK
        </button>
        <p>Untersuchungsfall nicht gefunden.</p>
      </main>
    );
  }

  if (!dataset) {
    return (
      <main className="headquarters">
        <button className="back-button" onClick={returnToHeadquarters}>
          <ArrowLeft size={16} /> HAUPTQUARTIER
        </button>
        <h1>Variablenanalyse</h1>
        <p>Für diesen Fall sind noch keine Daten verfügbar.</p>
      </main>
    );
  }

  const chartData = dataset.observations;

  return (
    <motion.main
      className="data-explorer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
    >
      <button className="back-button" onClick={returnToHeadquarters}>
        <ArrowLeft size={16} /> HAUPTQUARTIER
      </button>

      <header className="evidence-heading">
        <span className="eyebrow">FALL #{gameCase.number} / DATENEXPLORER</span>
        <h1>Daten erkunden</h1>
        <p>Untersuche einzelne Variablen und ihre Verteilungen.</p>
      </header>

      <section className="data-workspace" aria-label="Datenanalyse">
        <div className="data-layout">
          <aside className="data-controls" aria-label="Variablenauswahl">
            <div className="data-variables">
              <h2>Variable auswählen</h2>
              <fieldset className="explorer-choice">
                <legend className="sr-only">Verfügbare Variablen</legend>
                <div className="variable-options">
                  {variables.map((id) => (
                    <label key={id} className="explorer-option">
                      <input
                        type="radio"
                        name="variable-selection"
                        value={id}
                        checked={selectedVariable === id}
                        onChange={() => setSelectedVariable(id)}
                      />
                      <span>{variableLabels[id]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="data-info-panel">
              <div className="info-block">
                <p className="info-label">Einheit</p>
                <p className="info-value">{variableUnits[selectedVariable]}</p>
              </div>
              <div className="info-block">
                <p className="info-label">Schulen</p>
                <p className="info-value">{chartData.length}</p>
              </div>
            </div>
          </aside>

          <div className="data-results">
            <div className="data-chart-heading">
              <div>
                <h2>{variableLabels[selectedVariable]}</h2>
                <p>Verteilung der Werte an {chartData.length} Schulen</p>
              </div>
              <BarChart3 size={22} aria-hidden="true" />
            </div>

            <div className="chart-container">
              <HistogramComponent
                data={chartData}
                dataKey={selectedVariable}
                dataLabel={variableLabels[selectedVariable]}
                dataUnit={variableUnits[selectedVariable]}
                ariaLabel={`Histogramm zur Verteilung von ${variableLabels[selectedVariable]}. Die Beobachtungswerte sind in der nachfolgenden Datentabelle aufgeführt.`}
                bins={20}
              />
            </div>

            <div className="stats-section">
              <h3>Zusammenfassende Statistiken</h3>
              <BoxplotComponent
                data={chartData}
                dataKey={selectedVariable}
                dataLabel={variableLabels[selectedVariable]}
                dataUnit={variableUnits[selectedVariable]}
              />

              <CaseIntroButton
                onClick={openEffectExplorer}
              >
                Zu den Zusammenhängen
              </CaseIntroButton>
            </div>

            <details className="chart-data">
              <summary>Alle Daten anzeigen</summary>
              <div className="chart-table-scroll">
                <table>
                  <caption>{dataset.title}: {variableLabels[selectedVariable]}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Schule</th>
                      <th scope="col">{variableLabels[selectedVariable]} ({variableUnits[selectedVariable]})</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataset.observations.map((observation) => (
                      <tr key={observation.school_id}>
                        <th scope="row">{observation.school_id}</th>
                        <td>{observation[selectedVariable]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
