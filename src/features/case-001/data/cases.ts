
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
    title: "Digitale Ausstattung und Schulleistung",
    subtitle: "Entdecke eine mögliche Scheinkorrelation im schulischen Kontext",
    caseImage: "plot.svg",
    datasetId: "confounder-dataset",
    decisionQuestions: [
      {
        id: "q1-causality",
        question: "Welche Schlussfolgerung lässt sich aus dem beobachteten Zusammenhang ziehen?",
        options: [
          {
            value: "causal",
            label: "Mehr digitale Geräte führen zu besseren Mathematikleistungen."
          },
          {
            value: "association",
            label: "Es ist ein Zusammenhang erkennbar, aber ein ursächlicher Zusammenhang ist nicht bewiesen.",
            isCorrect: true
          },
          {
            value: "none",
            label: "Es besteht kein Zusammenhang."
          },
        ],
        feedback: "Eine Korrelation allein zeigt nicht, ob digitale Geräte tatsächlich bessere Ergebnisse verursachen.",
        hint: "Welche Schlussfolgerung lässt sich anhand von Beobachtungsdaten treffen?",
        correctMessage: "Richtig! Ein beobachteter Zusammenhang beweist noch keine Ursache.",
        incorrectMessage: "Aus einem beobachteten Zusammenhang allein lässt sich keine Ursache ableiten.",
      },
      {
        id: "q2-confounder",
        question: "Welche Variable könnte diesen Zusammenhang beeinflussen?",
        options: [
          {
            value: "social_index",
            label: "Sozialindex der Schule",
            isCorrect: true
          },
          {
            value: "weather",
            label: "Wetter am Tag der Prüfung"
          },
          {
            value: "school_id",
            label: "Schulnummer"
          },
        ],
        feedback: "Das soziale Umfeld könnte sowohl die digitale Ausstattung als auch die schulischen Leistungen beeinflussen. Es sind jedoch auch weitere Erklärungen möglich.",
        hint: "Welcher Einflussfaktor könnte mit beiden untersuchten Variablen zusammenhängen?",
        correctMessage: "Richtig! Der Sozialindex ist eine mögliche Störvariable, die den beobachteten Zusammenhang beeinflussen könnte.",
        incorrectMessage: "Der Sozialindex könnte sowohl mit der digitalen Ausstattung als auch mit den Mathematikleistungen zusammenhängen.",
      },
    ],
  },
];
