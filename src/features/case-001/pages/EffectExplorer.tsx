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
        <h1>Effect explorer</h1>
        <p>No dataset is available for this case yet.</p>
      </main>
    );
  }

  const chartData = dataset.observations;
  const chartDescription = `${variableLabels[yKey]} against ${variableLabels[xKey]}`;
  const correlation = pearsonCorrelation(chartData.map((item) => ({ x: item[xKey], y: item[yKey] })));

  return (
    <motion.main
      className="effect-explorer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
    >
      <button className="back-button" onClick={returnToHeadquarters}>
        <ArrowLeft size={16} /> HEADQUARTERS
      </button>

      <header className="evidence-heading">
        <span className="eyebrow">CASE #{gameCase.number} / EFFECT EXPLORER</span>
        <h1>Effect explorer</h1>
        <p>Compare two variables and investigate their relationship.</p>
      </header>

      <section className="effect-workspace" aria-label="Effect exploration">
        <div className="effect-layout">
          <aside className="effect-controls" aria-label="Variable selection and analysis options">
            <div className="effect-variables">
              <h2>Select variables</h2>
              <fieldset className="control-group">
                <legend className="sr-only">Axis selection</legend>
                <div>
                  <label htmlFor="x-variable">Horizontal axis</label>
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
                  <label htmlFor="y-variable">Vertical axis</label>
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
              <h3>Analysis options</h3>
              <fieldset className="control-group">
                <legend className="sr-only">Visualization options</legend>
                <div>
                  <label htmlFor="color-variable">Color by</label>
                  <select
                    id="color-variable"
                    value={colorKey || ""}
                    onChange={(event) => setColorKey(event.target.value ? (event.target.value as VariableId) : undefined)}
                    className="effect-select"
                  >
                    <option value="">None</option>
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
                  <span>Show regression line & 95% CI</span>
                </label>
              </fieldset>
            </div>

            <div className="effect-view-mode">
              <h3>Visualization mode</h3>
              <div className="view-mode-buttons">
                <button
                  className={`view-mode-btn ${viewMode === "colored" ? "active" : ""}`}
                  onClick={() => setViewMode("colored")}
                >
                  Colored Points
                </button>
                <button
                  className={`view-mode-btn ${viewMode === "stratified" ? "active" : ""}`}
                  onClick={() => setViewMode("stratified")}
                  disabled={!colorKey}
                >
                  Stratified View
                </button>
              </div>
            </div>

            <div className="effect-correlation-panel">
              <div className="correlation-block">
                <p className="correlation-label">Pearson r</p>
                <p className={correlation === null ? "correlation-unavailable" : "correlation-value"}>
                  {correlation === null ? "—" : correlation.toFixed(2)}
                </p>
                {correlation === null && (
                  <p className="correlation-note">
                    Requires variation in both variables.
                  </p>
                )}
              </div>
            </div>
          </aside>

          <div className="effect-results">
            <div className="effect-chart-heading">
              <div>
                <h2>{chartDescription}</h2>
                <p>Horizontal: {variableLabels[xKey]} ({variableUnits[xKey]}) · Vertical: {variableLabels[yKey]} ({variableUnits[yKey]})</p>
                {viewMode === "stratified" && colorKey && (
                  <p className="chart-subheading">
                    Split by {variableLabels[colorKey]} to compare relationships across groups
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
                ariaLabel={`Scatterplot showing ${chartDescription}${
                  showRegression
                    ? " with linear regression line and 95% confidence band"
                    : ""
                }${colorKey ? ` colored by ${variableLabels[colorKey]}` : ""}.`}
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
                ariaLabel={`Stratified scatterplots showing ${chartDescription}, split by ${
                  variableLabels[colorKey]
                }${
                  showRegression
                    ? " with linear regression lines and 95% confidence bands"
                    : ""
                }`}
              />
            ) : (
              <p className="explorer-info">Select a variable to color by to use Stratified View</p>
            )}

            <p className="chart-info">
              {chartData.length} school observations. Axes are scaled to the data and may not start at zero.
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
