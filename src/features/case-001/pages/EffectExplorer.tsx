
import { useState } from "react";
import { ArrowLeft, ChartScatter } from "lucide-react";
import { motion } from "motion/react";
import CaseIntroButton from "../CaseIntroButton";

import { Scatterplot } from "../components/investigation/Scatterplot";
import { StratifiedScatterplot } from "../components/investigation/StratifiedScatterplot";
import { variables, variableLabels, variableUnits, type VariableId } from "../components/investigation/variables";
import { datasets } from "../data/datasets";
import { cases } from "../data/cases";
import { useGameStore } from "../store/gameStore";
import { pearsonCorrelation } from "../components/investigation/correlation";

export function EffectExplorer() {
  const selectedCaseId = useGameStore((state) => state.selectedCaseId);
  const returnToHeadquarters = useGameStore((state) => state.returnToHeadquarters);
  const openRegressionExplorer = useGameStore((state) => state.openRegressionExplorer);
  const gameCase = cases.find((item) => item.id === selectedCaseId);
  const dataset = datasets.find((item) => item.id === gameCase?.datasetId);

  const [xKey, setXKey] = useState<VariableId>("digital_devices");
  const [yKey, setYKey] = useState<VariableId>("math_performance");
  const [colorKey, setColorKey] = useState<VariableId | undefined>();
  const [showRegression, setShowRegression] = useState(false);
  const [viewMode, setViewMode] = useState<"colored" | "stratified">("colored");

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
        <h1>Zusammenhänge untersuchen</h1>
        <p>Für diesen Fall sind noch keine Daten verfügbar.</p>
      </main>
    );
  }

  const chartData = dataset.observations;
  const chartDescription = `${variableLabels[yKey]} in Abhängigkeit von ${variableLabels[xKey]}`;
  const correlation = pearsonCorrelation(chartData.map((item) => ({ x: item[xKey], y: item[yKey] })));

  return (
    <motion.main
      className="effect-explorer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
    >
      <button className="back-button" onClick={returnToHeadquarters}>
        <ArrowLeft size={16} /> HAUPTQUARTIER
      </button>

      <header className="evidence-heading">
        <span className="eyebrow">FALL #{gameCase.number} / ZUSAMMENHÄNGE UNTERSUCHEN</span>
        <h1>Zusammenhänge untersuchen</h1>
        <p>Vergleiche zwei Variablen und untersuche ihren Zusammenhang.</p>
      </header>

      <section className="effect-workspace" aria-label="Untersuchung von Zusammenhängen">
        <div className="effect-layout">
          <aside className="effect-controls" aria-label="Variablenauswahl und Analyseoptionen">
            <div className="effect-variables">
              <h2>Variablen auswählen</h2>
              <fieldset className="control-group">
                <legend className="sr-only">Achsen auswählen</legend>
                <div>
                  <label htmlFor="x-variable">Horizontale Achse</label>
                  <select
                    id="x-variable"
                    value={xKey}
                    onChange={(event) => setXKey(event.target.value as VariableId)}
                    className="effect-select"
                  >
                    {variables.map((id) => (
                      <option key={id} value={id}>{variableLabels[id]}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="y-variable">Vertikale Achse</label>
                  <select
                    id="y-variable"
                    value={yKey}
                    onChange={(event) => setYKey(event.target.value as VariableId)}
                    className="effect-select"
                  >
                    {variables.map((id) => (
                      <option key={id} value={id}>{variableLabels[id]}</option>
                    ))}
                  </select>
                </div>
              </fieldset>
            </div>

            <div className="effect-options">
              <h3>Analyseoptionen</h3>
              <fieldset className="control-group">
                <legend className="sr-only">Visualisierungsoptionen</legend>
                <div>
                  <label htmlFor="color-variable">Färbung nach</label>
                  <select
                    id="color-variable"
                    value={colorKey || ""}
                    onChange={(event) => setColorKey(event.target.value ? (event.target.value as VariableId) : undefined)}
                    className="effect-select"
                  >
                    <option value="">Keine</option>
                    {variables.map((id) => (
                      <option key={id} value={id}>{variableLabels[id]}</option>
                    ))}
                  </select>
                </div>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={showRegression}
                    onChange={(e) => setShowRegression(e.target.checked)}
                  />
                  <span>Regressionsgerade und 95-%-Konfidenzintervall anzeigen</span>
                </label>
              </fieldset>
            </div>

            <div className="effect-view-mode">
              <h3>Darstellungsmodus</h3>
              <div className="view-mode-buttons">
                <button
                  className={`view-mode-btn ${viewMode === "colored" ? "active" : ""}`}
                  onClick={() => setViewMode("colored")}
                >
                  Farbige Datenpunkte
                </button>
                <button
                  className={`view-mode-btn ${viewMode === "stratified" ? "active" : ""}`}
                  onClick={() => setViewMode("stratified")}
                  disabled={!colorKey}
                >
                  Getrennte Gruppenansicht
                </button>
              </div>
            </div>

            <div className="effect-correlation-panel">
              <div className="correlation-block">
                <p className="correlation-label">Pearson-Korrelation (r)</p>
                <p className={correlation === null ? "correlation-unavailable" : "correlation-value"}>
                  {correlation === null ? "—" : correlation.toFixed(2)}
                </p>
                {correlation === null && (
                  <p className="correlation-note">
                    Beide Variablen müssen eine Streuung aufweisen.
                  </p>
                )}
              </div>
            </div>
          </aside>

          <div className="effect-results">
            <div className="effect-chart-heading">
              <div>
                <h2>{chartDescription}</h2>
                <p>Horizontal: {variableLabels[xKey]} ({variableUnits[xKey]}) · Vertikal: {variableLabels[yKey]} ({variableUnits[yKey]})</p>
                {viewMode === "stratified" && colorKey && (
                  <p className="chart-subheading">
                    Aufgeteilt nach {variableLabels[colorKey]}, um Zusammenhänge zwischen den Gruppen zu vergleichen
                  </p>
                )}
              </div>
              <ChartScatter size={22} aria-hidden="true" />
            </div>

            {viewMode === "colored" ? (
              <Scatterplot
                data={chartData}
                xKey={xKey}
                yKey={yKey}
                xLabel={variableLabels[xKey]}
                yLabel={variableLabels[yKey]}
                xUnit={variableUnits[xKey]}
                yUnit={variableUnits[yKey]}
                showRegression={showRegression}
                colorKey={colorKey}
                colorLabel={colorKey ? variableLabels[colorKey] : undefined}
                ariaLabel={`Streudiagramm zur Darstellung von ${chartDescription}${
                  showRegression
                    ? " mit linearer Regressionsgerade und 95-%-Konfidenzband"
                    : ""
                }${colorKey ? `, eingefärbt nach ${variableLabels[colorKey]}` : ""}.`}
              />
            ) : colorKey ? (
              <StratifiedScatterplot
                data={chartData}
                xKey={xKey}
                yKey={yKey}
                stratifyKey={colorKey}
                xLabel={variableLabels[xKey]}
                yLabel={variableLabels[yKey]}
                stratifyLabel={variableLabels[colorKey]}
                xUnit={variableUnits[xKey]}
                yUnit={variableUnits[yKey]}
                showRegression={showRegression}
                ariaLabel={`Getrennte Streudiagramme zur Darstellung von ${chartDescription}, aufgeteilt nach ${
                  variableLabels[colorKey]
                }${
                  showRegression
                    ? " mit linearen Regressionsgeraden und 95-%-Konfidenzbändern"
                    : ""
                }`}
              />
            ) : (
              <p className="explorer-info">
                Wähle eine Variable für die Färbung aus, um die getrennte Gruppenansicht zu verwenden.
              </p>
            )}

            <p className="chart-info">
              {chartData.length} Beobachtungen von Schulen. Die Achsen werden an die Daten angepasst und beginnen möglicherweise nicht bei null.
            </p>

            <CaseIntroButton
              onClick={openRegressionExplorer}
            >
              Konfundierung prüfen
            </CaseIntroButton>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
