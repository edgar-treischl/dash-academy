import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { Scatterplot } from "../components/investigation/Scatterplot";
import { datasets } from "../data/datasets";
import { useGameStore } from "../store/gameStore";

export function FactSheet() {
  const returnToHeadquarters = useGameStore((state) => state.returnToHeadquarters);
  const openVariablePicker = useGameStore((state) => state.openVariablePicker);
  
  if (!datasets || datasets.length === 0) {
    throw new Error("Dataset not found: Unable to load investigation data");
  }
  
  const observations = datasets[0].observations;

  if (!observations || observations.length === 0) {
    throw new Error("No observations found in dataset");
  }

  return (
    <motion.main
      className="fact-sheet"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <button className="back-button" onClick={returnToHeadquarters}>
        <ArrowLeft size={16} /> HEADQUARTERS
      </button>
      <header className="fact-sheet-heading">
        <span className="eyebrow">CASE #001 / FACT SHEET</span>
        <h1>Digitale Ausstattung und Mathematikleistung</h1>
        <p>Eine mögliche Scheinkorrelation im schulischen Kontext</p>
      </header>
      <section className="fact-sheet-section">
        <h2>Die Ausgangsfrage</h2>
        <div className="fact-sheet-content">
          <p>Schulen mit mehr digitalen Geräten erzielen in diesem simulierten Datensatz
            tendenziell höhere Mathematikergebnisse. Verursacht die Ausstattung die
            Unterschiede? Ein beobachteter Zusammenhang allein beantwortet diese Frage nicht.</p>
          <p>Der Datensatz enthält {observations.length} simulierte Schulen und keine realen Schulergebnisse.</p>
        </div>
      </section>
      <section className="fact-sheet-section">
        <h2>Der beobachtete Zusammenhang</h2>
        <p className="chart-caption">Jeder Punkt steht für eine simulierte Schule.</p>
        <Scatterplot
          data={observations}
          xKey="digital_devices"
          yKey="math_performance"
          xLabel="Digitale Ausstattung"
          yLabel="Mathematikleistung"
          xUnit="Geräte pro 100 Schüler"
          yUnit="Punkte"
          ariaLabel="Punktdiagramm der simulierten Schulen: digitale Ausstattung im Vergleich zur Mathematikleistung."
        />
      </section>
      <section className="fact-sheet-section">
        <h2>Eine mögliche dritte Variable</h2>
        <div className="fact-sheet-content">
          <p>Der Sozialindex beschreibt den sozialen Kontext einer Schule. Er könnte
            sowohl mit ihrer Ausstattung als auch mit den Lernbedingungen zusammenhängen.
            Solche Drittvariablen können einen beobachteten Zusammenhang mit erklären.</p>
          <p>Die vorliegenden Daten beweisen weder einen Effekt digitaler Geräte noch,
            dass der Sozialindex die einzige Erklärung ist. Vergleiche die Variablen und
            prüfe im Regression Explorer, wie sich die Schätzung verändert.</p>
        </div>
      </section>
      <section className="fact-sheet-section">
        <h2>Das Wichtigste</h2>
        <div className="fact-sheet-content">
          <p>Korrelation ist nicht gleich Kausalität. Andere Einflussgrößen und der Kontext
            müssen berücksichtigt werden, bevor eine Ursache behauptet werden kann.</p>
        </div>
      </section>
      <button className="primary-button" onClick={openVariablePicker}>Explore the data</button>
    </motion.main>
  );
}
