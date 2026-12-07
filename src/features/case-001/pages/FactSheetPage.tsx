
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { Scatterplot } from "../components/investigation/Scatterplot";
import { datasets } from "../data/datasets";
import { useGameStore } from "../store/gameStore";
import CaseIntroButton from "../CaseIntroButton";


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
        <span className="eyebrow">FALL #001 / FAKTENBLATT</span>
        <h1>Digitale Ausstattung und Mathematikleistung</h1>
        <p>Wie eine Scheinkorrelation entsteht</p>
      </header>

      <section className="fact-sheet-section">
        <h2>Was ist eine Scheinkorrelation?</h2>
        <div className="fact-sheet-content">
          <p>
            Zwei Dinge können miteinander zusammenhängen, ohne dass das eine
            die Ursache des anderen ist. Ein solcher Zusammenhang kann durch
            eine dritte Variable entstehen. Das nennt man Scheinkorrelation.
          </p>
          <p>
            Ein klassisches Beispiel sind Geschlecht, Schuhgröße und Einkommen:
            In einer Untersuchung könnte sich zeigen, dass Menschen mit größeren
            Schuhen im Durchschnitt mehr verdienen. Das bedeutet aber nicht,
            dass große Schuhe zu einem höheren Einkommen führen. Eine mögliche
            Erklärung ist das Geschlecht: Männer haben im Durchschnitt größere
            Füße und verdienen in vielen Untersuchungen im Durchschnitt mehr.
            Das Geschlecht hängt also mit beiden Variablen zusammen und kann
            den beobachteten Zusammenhang zwischen Schuhgröße und Einkommen
            teilweise erklären.
          </p>
          <p>
            Dieses Beispiel zeigt: Nur weil zwei Dinge gemeinsam auftreten,
            bedeutet das nicht, dass sie sich gegenseitig beeinflussen.
            Man muss auch nach möglichen dritten Variablen suchen.
          </p>
        </div>
      </section>

      <section className="fact-sheet-section">
        <h2>Die Ausgangsfrage</h2>
        <div className="fact-sheet-content">
          <p>
            Dasselbe Problem könnte auch bei unserer Untersuchung auftreten.
            Schulen mit mehr digitalen Geräten erzielen in diesem simulierten
            Datensatz tendenziell bessere Mathematikergebnisse. Aber bedeutet
            das wirklich, dass digitale Geräte die Leistungen verbessern?
          </p>
          <p>
            Der Datensatz enthält {observations.length} simulierte Schulen
            und keine echten Schulergebnisse. Wir wollen herausfinden,
            ob der beobachtete Zusammenhang tatsächlich auf die digitale
            Ausstattung zurückzuführen ist oder ob eine weitere Variable
            eine Rolle spielt.
          </p>
        </div>
      </section>

      <section className="fact-sheet-section">
        <h2>Der beobachtete Zusammenhang</h2>
        <p className="chart-caption">
          Jeder Punkt steht für eine simulierte Schule.
        </p>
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
        <div className="fact-sheet-content">
          <p>
            Das Punktdiagramm zeigt einen positiven Zusammenhang:
            Je mehr digitale Geräte eine Schule hat, desto höher sind
            tendenziell ihre Mathematikergebnisse. Auf den ersten Blick
            könnte man vermuten, dass die Geräte für die besseren Leistungen
            verantwortlich sind. Doch wie beim Beispiel mit Schuhgröße
            und Einkommen reicht diese Beobachtung nicht aus, um eine
            Ursache zu erkennen.
          </p>
        </div>
      </section>

      <section className="fact-sheet-section">
        <h2>Eine mögliche dritte Variable: der Sozialindex</h2>
        <div className="fact-sheet-content">
          <p>
            Eine mögliche Erklärung könnte der Sozialindex sein. Er beschreibt
            die sozialen Bedingungen einer Schule. Schulen mit günstigeren
            sozialen Bedingungen könnten sowohl besser ausgestattet sein
            als auch bessere Voraussetzungen zum Lernen bieten. Dadurch
            könnten ihre Schülerinnen und Schüler bessere Mathematikergebnisse
            erzielen.
          </p>
          <p>
            Der Sozialindex könnte somit sowohl mit der digitalen Ausstattung
            als auch mit der Mathematikleistung zusammenhängen. Er wäre dann
            eine sogenannte Drittvariable, die den beobachteten Zusammenhang
            zumindest teilweise erklären könnte. Die digitale Ausstattung
            und die Mathematikleistung würden also gemeinsam auftreten,
            ohne dass die Geräte allein für die besseren Ergebnisse
            verantwortlich sein müssen.
          </p>
        </div>
      </section>

      <section className="fact-sheet-section">
        <h2>Was müssen wir untersuchen?</h2>
        <div className="fact-sheet-content">
          <p>
            Um die mögliche Scheinkorrelation zu prüfen, müssen wir den
            Sozialindex berücksichtigen. Wir können untersuchen, ob der
            Zusammenhang zwischen digitaler Ausstattung und Mathematikleistung
            bestehen bleibt, wenn wir die sozialen Bedingungen der Schulen
            mit einbeziehen.
          </p>
          <p>
            Wird der Zusammenhang dadurch deutlich schwächer, könnte das
            ein Hinweis auf eine Scheinkorrelation sein. Bleibt er bestehen,
            könnte es weitere Erklärungen oder tatsächlich einen eigenen
            Zusammenhang geben. Die vorliegenden Daten beweisen weder
            einen ursächlichen Effekt digitaler Geräte noch, dass der
            Sozialindex die einzige Erklärung ist.
          </p>
        </div>
      </section>

      <section className="fact-sheet-section">
        <h2>Das Wichtigste</h2>
        <div className="fact-sheet-content">
          <p>
            Eine Korrelation bedeutet nicht automatisch Kausalität.
            Zwei Variablen können zusammenhängen, weil eine dritte Variable
            beide beeinflusst. Das nennt man Scheinkorrelation.
          </p>
          <p>
            Deshalb gilt bei jeder Datenanalyse: Nicht nur Zusammenhänge
            erkennen, sondern auch mögliche Erklärungen dahinter untersuchen,
            bevor man behauptet, dass eine Sache die andere verursacht.
          </p>
        </div>
      </section>

      <CaseIntroButton
        onClick={openVariablePicker}
      >
        Zum Datenexplorer
        </CaseIntroButton>
    </motion.main>
  );
}
