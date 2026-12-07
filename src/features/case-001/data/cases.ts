export interface DecisionQuestion {
  id: string;
  question: string;
  options: Array<{ value: string; label: string; isCorrect?: boolean }>;
  feedback?: string;
  hint?: string;
  correctMessage?: string;
  incorrectMessage?: string;
}

export const cases: Array<{
  id: string;
  number: string;
  title: string;
  subtitle: string;
  caseImage: string;
  datasetId: string;
  decisionQuestions: DecisionQuestion[];
}> = [
  {
    id: "confounding_school_education",
    number: "001",
    title: "Digitale Ausstattung und Mathematikleistung",
    subtitle: "Entdecke eine mögliche Scheinkorrelation im schulischen Kontext",
    caseImage: "plot.svg",
    datasetId: "confounder-dataset",
    decisionQuestions: [
      {
        id: "q1-causality",
        question: "Was lässt sich aus dem beobachteten Zusammenhang schließen?",
        options: [
          { value: "causal", label: "Mehr Geräte verursachen bessere Mathematikleistungen." },
          { value: "association", label: "Ein Zusammenhang ist sichtbar, aber eine Ursache ist nicht bewiesen.", isCorrect: true },
          { value: "none", label: "Es gibt keinen Zusammenhang." },
        ],
        feedback: "Eine Korrelation allein zeigt nicht, ob digitale Geräte die Ergebnisse verursachen.",
        hint: "Welche Schlussfolgerung ist mit Beobachtungsdaten möglich?",
        correctMessage: "Richtig! Ein Zusammenhang allein belegt keine Ursache.",
        incorrectMessage: "Aus dem Zusammenhang allein lässt sich keine Ursache ableiten.",
      },
      {
        id: "q2-confounder",
        question: "Welche Variable könnte den Zusammenhang beeinflussen?",
        options: [
          { value: "social_index", label: "Sozialindex der Schule", isCorrect: true },
          { value: "weather", label: "Wetter am Prüfungstag" },
          { value: "school_id", label: "Schulnummer" },
        ],
        feedback: "Der soziale Kontext könnte sowohl die Ausstattung als auch die Ergebnisse beeinflussen. Weitere Erklärungen bleiben möglich.",
        hint: "Welcher Faktor könnte mit beiden Variablen zusammenhängen?",
        correctMessage: "Richtig! Der Sozialindex ist eine mögliche Störvariable.",
        incorrectMessage: "Der Sozialindex könnte mit beiden Variablen zusammenhängen.",
      },
    ],
  },
];
