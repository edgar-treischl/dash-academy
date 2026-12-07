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
          <ArrowLeft size={16} /> BACK
        </button>
        <p>Investigation not found.</p>
      </main>
    );
  }

  if (!dataset) {
    return (
      <main className="headquarters">
        <button className="back-button" onClick={returnToHeadquarters}>
          <ArrowLeft size={16} /> HEADQUARTERS
        </button>
        <h1>Variable analysis</h1>
        <p>No dataset is available for this case yet.</p>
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
        <ArrowLeft size={16} /> HEADQUARTERS
      </button>

      <header className="evidence-heading">
        <span className="eyebrow">CASE #{gameCase.number} / DATA EXPLORER</span>
        <h1>Data explorer</h1>
        <p>Explore individual variables and their distributions.</p>
      </header>

      <section className="data-workspace" aria-label="Data exploration">
        <div className="data-layout">
          <aside className="data-controls" aria-label="Variable selection">
            <div className="data-variables">
              <h2>Select a variable</h2>
              <fieldset className="explorer-choice">
                <legend className="sr-only">Available variables</legend>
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
                <p className="info-label">Unit</p>
                <p className="info-value">{variableUnits[selectedVariable]}</p>
              </div>
              <div className="info-block">
                <p className="info-label">Schools</p>
                <p className="info-value">{chartData.length}</p>
              </div>
            </div>
          </aside>

          <div className="data-results">
            <div className="data-chart-heading">
              <div>
                <h2>{variableLabels[selectedVariable]}</h2>
                <p>Distribution of values across {chartData.length} schools</p>
              </div>
              <BarChart3 size={22} aria-hidden="true" />
            </div>

            <div className="chart-container">
              <HistogramComponent
                data={chartData}
                dataKey={selectedVariable}
                dataLabel={variableLabels[selectedVariable]}
                dataUnit={variableUnits[selectedVariable]}
                ariaLabel={`Histogram showing distribution of ${variableLabels[selectedVariable]}. The observations are available in the data table below.`}
                bins={20}
              />
            </div>

            <div className="stats-section">
              <h3>Summary statistics</h3>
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
              <summary>View all data</summary>
              <div className="chart-table-scroll">
                <table>
                  <caption>{dataset.title}: {variableLabels[selectedVariable]}</caption>
                  <thead>
                    <tr>
                      <th scope="col">School</th>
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
