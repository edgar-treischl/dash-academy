
import { useState } from "react";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import CaseIntroButton from "../CaseIntroButton";

import { variableLabels } from "../components/investigation/variables";
import { cases } from "../data/cases";
import { useGameStore } from "../store/gameStore";
import regressionResultsData from "../data/regression_results_by_confounder.json";

type ConfoundrKey = "social_index" | "school_size" | "teacher_experience" | "school_type" | "social_group";

const controlVariables: Record<ConfoundrKey, { label: string; reason: string }> = {
  social_index: {
    label: variableLabels.social_index,
    reason: "Das soziale Umfeld einer Schule kann sowohl mit ihren verfügbaren Ressourcen als auch mit den Leistungen ihrer Schülerinnen und Schüler zusammenhängen.",
  },
  school_size: {
    label: variableLabels.school_size,
    reason: "Die Schulgröße kann sowohl mit der Anzahl verfügbarer digitaler Geräte als auch mit den Lernbedingungen zusammenhängen.",
  },
  teacher_experience: {
    label: variableLabels.teacher_experience,
    reason: "Die Berufserfahrung der Lehrkräfte kann sowohl mit der Nutzung schulischer Ressourcen als auch mit den Leistungen der Schülerinnen und Schüler zusammenhängen.",
  },
  school_type: {
    label: "Schultyp",
    reason: "Verschiedene Schultypen können sich sowohl hinsichtlich ihrer Ressourcen als auch hinsichtlich ihrer Schülerschaft unterscheiden.",
  },
  social_group: {
    label: "Soziale Gruppe",
    reason: "Soziale Gruppen können sich sowohl beim Zugang zu Ressourcen als auch bei den Lernmöglichkeiten unterscheiden.",
  },
};

interface RegressionModel {
  model: string;
  estimate: number;
  conf_low: number;
  conf_high: number;
  p_value: number;
  significant: boolean;
  r_squared: number;
  n: number;
}

interface ConfoundingAnalysis {
  coefficient_change_percent: number;
  interpretation: string;
}

interface RegressionResults {
  unadjusted: RegressionModel;
  adjusted: RegressionModel;
  confounding: ConfoundingAnalysis;
}

export function RegressionExplorer() {
  const selectedCaseId = useGameStore((state) => state.selectedCaseId);
  const returnToHeadquarters = useGameStore((state) => state.returnToHeadquarters);
  const openDecisionRoom = useGameStore((state) => state.openDecisionRoom);

  const gameCase = cases.find((item) => item.id === selectedCaseId);

  const [selectedConfounder, setSelectedConfounder] = useState<ConfoundrKey | "">("");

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

  // Jeder Vergleich verwendet dasselbe unkorrigierte Ausgangsmodell.
  const unadjusted = regressionResultsData.social_index.unadjusted;
  const results: RegressionResults | null = selectedConfounder
    ? regressionResultsData[selectedConfounder]
    : null;

  return (
    <motion.main
      className="regression-explorer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
    >
      <button className="back-button" onClick={returnToHeadquarters}>
        <ArrowLeft size={16} /> HAUPTQUARTIER
      </button>

      <header className="evidence-heading">
        <span className="eyebrow">FALL #{gameCase.number} / REGRESSIONSANALYSE</span>
        <h1>Regression untersuchen</h1>
        <p>Untersuche, ob andere Einflussfaktoren den beobachteten Zusammenhang verändern.</p>
      </header>

      <section className="regression-workspace" aria-label="Regressionsanalyse">
        <div className="regression-layout">
          <aside className="regression-controls" aria-label="Regressionssteuerung und Statistiken">
            <div className="regression-variables">
              <h2>Modell anpassen</h2>
              <div className="model-explanation">
                <p>
                  Diese Regression untersucht, wie die Mathematikleistungen mit der Anzahl digitaler
                  Geräte pro 100 Schülerinnen und Schüler zusammenhängen. Dieser Zusammenhang steht
                  im Mittelpunkt dieses Untersuchungsfalls.
                </p>
                <p>
                  Beginne ohne Kontrollvariable und füge anschließend einen möglichen Störfaktor hinzu,
                  um die Schätzwerte zu vergleichen. Eine Veränderung kann auf eine alternative
                  Erklärung hindeuten, beweist jedoch keinen kausalen Zusammenhang.
                </p>
              </div>
              <div>
                <label htmlFor="confounder-select">Kontrollvariable berücksichtigen</label>
                <select
                  id="confounder-select"
                  value={selectedConfounder}
                  onChange={(e) => setSelectedConfounder(e.target.value as ConfoundrKey | "")}
                  className="confounder-select"
                >
                  <option value="">Keine Kontrollvariable</option>
                  {(Object.keys(controlVariables) as ConfoundrKey[]).map((key) => (
                    <option key={key} value={key}>{controlVariables[key].label}</option>
                  ))}
                </select>
              </div>
              <div className="confounder-info">
                {selectedConfounder ? (
                  <p>
                    {controlVariables[selectedConfounder].reason}
                    {" "}Vergleiche den angepassten Schätzwert mit dem ursprünglichen Schätzwert.
                  </p>
                ) : (
                  <p>
                    Das ursprüngliche Modell berücksichtigt ausschließlich die Anzahl digitaler
                    Geräte. Wähle eine Kontrollvariable aus, um eine weitere mögliche Erklärung
                    zu untersuchen.
                  </p>
                )}
              </div>
            </div>
            <div className="regression-stats-panel">
                <div className="stat-block">
                  <h3>Ursprüngliches Modell</h3>
                  <p className="stat-label">Regressionskoeffizient</p>
                  <p className="stat-value">{unadjusted.estimate.toFixed(4)}</p>
                  <p className="stat-label">95-%-Konfidenzintervall</p>
                  <p className="stat-value ci">
                    [{unadjusted.conf_low.toFixed(4)}, {unadjusted.conf_high.toFixed(4)}]
                  </p>
                  <p className="stat-label">p-Wert</p>
                  <p className={`stat-value ${unadjusted.p_value < 0.05 ? "significant" : ""}`}>
                    {unadjusted.p_value.toFixed(4)}
                    {unadjusted.p_value < 0.05 ? " *" : ""}
                  </p>
                  <p className="stat-label">Bestimmtheitsmaß (R²)</p>
                  <p className="stat-value">{unadjusted.r_squared.toFixed(3)}</p>
                </div>

                {results && (
                <div className="stat-block">
                  <h3>Kontrolliertes Modell</h3>
                  <p className="stat-label">Regressionskoeffizient</p>
                  <p className="stat-value">{results.adjusted.estimate.toFixed(4)}</p>
                  <p className="stat-label">95-%-Konfidenzintervall</p>
                  <p className="stat-value ci">
                    [{results.adjusted.conf_low.toFixed(4)}, {results.adjusted.conf_high.toFixed(4)}]
                  </p>
                  <p className="stat-label">p-Wert</p>
                  <p className={`stat-value ${results.adjusted.p_value < 0.05 ? "significant" : ""}`}>
                    {results.adjusted.p_value.toFixed(4)}
                    {results.adjusted.p_value < 0.05 ? " *" : ""}
                  </p>
                  <p className="stat-label">Bestimmtheitsmaß (R²)</p>
                  <p className="stat-value">{results.adjusted.r_squared.toFixed(3)}</p>
                </div>
                )}

                {results && selectedConfounder && (
                <div className="stat-block confounding">
                  <h3>Modellvergleich</h3>
                  <p className="stat-label">Veränderung des Koeffizienten</p>
                  <p
                    className={`stat-value ${
                      results.confounding.coefficient_change_percent > 0 ? "positive" : "negative"
                    }`}
                  >
                    {results.confounding.coefficient_change_percent > 0 ? "+" : ""}
                    {results.confounding.coefficient_change_percent.toFixed(1)}%
                  </p>
                  <p className="stat-label">Ausmaß der Veränderung</p>
                  <p className={`stat-value ${results.confounding.interpretation.toLowerCase()}`}>
                    {results.confounding.interpretation}
                  </p>
                  <p className="confounding-explanation">
                    {getConfoundingExplanation(
                      results.confounding.coefficient_change_percent,
                      unadjusted.estimate,
                      results.adjusted.estimate,
                      selectedConfounder
                    )}
                  </p>
                </div>
                )}
            </div>
          </aside>

          <div className="regression-results">
            <div className="regression-chart-heading">
              <div>
                <h2>{results ? "Vergleich der Koeffizienten" : "Unkorrigierter Koeffizient"}</h2>
                <p>Zusammenhang zwischen digitalen Geräten und Mathematikleistungen</p>
              </div>
              <TrendingUp size={22} aria-hidden="true" />
            </div>

            <div className="coefficient-plot-container">
              <DotAndWhiskerPlot unadjusted={unadjusted} adjusted={results?.adjusted} />
            </div>
            <br/>
            <CaseIntroButton
              onClick={openDecisionRoom}
              >
              Zum Quiz
            </CaseIntroButton>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

// ============================================================
// Punkt-Konfidenzintervall-Diagramm
// ============================================================

function DotAndWhiskerPlot({
  unadjusted,
  adjusted,
}: {
  unadjusted: RegressionModel;
  adjusted?: RegressionModel;
}) {
  const data = adjusted ? [unadjusted, adjusted] : [unadjusted];

  const allValues = data.flatMap((d) => [d.conf_low, d.estimate, d.conf_high]);
  const minVal = Math.min(...allValues, 0);
  const maxVal = Math.max(...allValues, 0);
  const range = maxVal - minVal || 1;

  const getXPosition = (value: number) => {
    return 55 + ((value - minVal) / range) * 490;
  };

  return (
    <div className="dot-whisker-plot">
      <div className="plot-legend" aria-hidden="true">
        <span><i className="legend-unadjusted" /> Unkorrigiert</span>
        {adjusted && <span><i className="legend-adjusted" /> Kontrolliert</span>}
        <span><i className="legend-zero" /> Kein Effekt</span>
      </div>
      <svg
        viewBox="0 0 600 270"
        role="img"
        aria-label={`Regressionskoeffizienten mit 95-%-Konfidenzintervallen. Unkorrigiert: ${unadjusted.estimate.toFixed(4)}, Intervall ${unadjusted.conf_low.toFixed(4)} bis ${unadjusted.conf_high.toFixed(4)}.${adjusted ? ` Kontrolliert: ${adjusted.estimate.toFixed(4)}, Intervall ${adjusted.conf_low.toFixed(4)} bis ${adjusted.conf_high.toFixed(4)}.` : ""}`}
      >
        {[minVal, (minVal + maxVal) / 2, maxVal].map((val, i) => (
          <line
            key={`grid-${i}`}
            x1={getXPosition(val)}
            y1="24"
            x2={getXPosition(val)}
            y2="220"
            stroke="#d3dfe2"
            strokeWidth="1"
          />
        ))}
        <line x1={getXPosition(0)} y1="24" x2={getXPosition(0)} y2="220" stroke="#59676b" strokeWidth="2" strokeDasharray="5 6" />

        {data.map((model, idx) => {
          const y = adjusted ? 80 + idx * 90 : 125;
          const xMin = getXPosition(model.conf_low);
          const xMid = getXPosition(model.estimate);
          const xMax = getXPosition(model.conf_high);
          const color = idx === 0 ? "#00698e" : "#aa501c";

          return (
            <g key={`model-${idx}`}>
              <line x1={xMin} y1={y} x2={xMax} y2={y} stroke={color} strokeWidth="4" />
              <line x1={xMin} y1={y - 9} x2={xMin} y2={y + 9} stroke={color} strokeWidth="3" />
              <line x1={xMax} y1={y - 9} x2={xMax} y2={y + 9} stroke={color} strokeWidth="3" />
              <circle cx={xMid} cy={y} r="8" fill={color} stroke="var(--noir-surface)" strokeWidth="2" />
              <text
                x={xMid}
                y={y - 20}
                fontSize="16"
                fill="#252a2d"
                fontFamily="DM Mono, monospace"
                textAnchor="middle"
              >
                {model.estimate.toFixed(4)}
              </text>
            </g>
          );
        })}

        <line x1="55" y1="220" x2="545" y2="220" stroke="#87999e" strokeWidth="1" />
        {[minVal, (minVal + maxVal) / 2, maxVal].map((val, i) => (
          <g key={`tick-${i}`}>
            <line
              x1={getXPosition(val)}
              y1="220"
              x2={getXPosition(val)}
              y2="227"
              stroke="#87999e"
              strokeWidth="1"
            />
            <text
              x={getXPosition(val)}
              y="251"
              fontSize="16"
              fill="#59676b"
              textAnchor="middle"
              fontFamily="DM Mono, monospace"
            >
              {val.toFixed(2)}
            </text>
          </g>
        ))}
      </svg>
      <p className="plot-caption">Regressionskoeffizient und 95-%-Konfidenzintervall</p>
    </div>
  );
}

// ============================================================
// Hilfsfunktionen
// ============================================================

function getConfoundingExplanation(
  changePercent: number,
  unadjustedCoef: number,
  adjustedCoef: number,
  confounder: ConfoundrKey
): string {
  const confLabel = controlVariables[confounder].label;
  const signFlipped = (unadjustedCoef > 0) !== (adjustedCoef > 0);

  if (Math.abs(changePercent) > 50) {
    if (signFlipped) {
      return `Der geschätzte Zusammenhang kehrt seine Richtung um, nachdem für ${confLabel} kontrolliert wurde. Diese erhebliche Veränderung deutet darauf hin, dass der ursprüngliche Zusammenhang durch einen Störfaktor beeinflusst sein könnte. Sie belegt jedoch keinen kausalen Effekt.`;
    }
    return `Der Schätzwert verändert sich deutlich (${Math.abs(changePercent).toFixed(1)}%), nachdem für ${confLabel} kontrolliert wurde. Dies deutet darauf hin, dass der ursprüngliche Zusammenhang durch einen Störfaktor beeinflusst sein könnte. Die Ursache dafür ist damit jedoch nicht geklärt.`;
  }

  if (Math.abs(changePercent) > 20) {
    return `Der Schätzwert verändert sich mäßig (${Math.abs(changePercent).toFixed(1)}%), nachdem für ${confLabel} kontrolliert wurde. Überlege, welche weiteren Faktoren den beobachteten Zusammenhang erklären könnten.`;
  }

  return `Der Schätzwert bleibt weitgehend unverändert (${Math.abs(changePercent).toFixed(1)}%), nachdem für ${confLabel} kontrolliert wurde. Das allein schließt andere mögliche Erklärungen jedoch nicht aus.`;
}
