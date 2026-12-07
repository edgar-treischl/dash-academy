
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

import { cases } from "../data/cases";
import { useGameStore } from "../store/gameStore";


export function DecisionRoom() {
  const selectedCaseId = useGameStore((state) => state.selectedCaseId);
  const progress = useGameStore((state) =>
    selectedCaseId ? state.progressByCase[selectedCaseId] : undefined
  );
  const returnToHeadquarters = useGameStore((state) => state.returnToHeadquarters);
  const recordDecisionAnswer = useGameStore((state) => state.recordDecisionAnswer);
  const resetDecisionAnswers = useGameStore((state) => state.resetDecisionAnswers);
  const gameCase = cases.find((item) => item.id === selectedCaseId);
  const questions = gameCase?.decisionQuestions ?? [];
  const answers = progress?.decisionAnswers ?? {};
  const firstUnanswered = questions.findIndex((question) => !answers[question.id]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(
    firstUnanswered === -1 ? 0 : firstUnanswered
  );
  const [showResults, setShowResults] = useState(
    questions.length > 0 && firstUnanswered === -1
  );
  const [pendingAnswer, setPendingAnswer] = useState<string | null>(null);

  if (!gameCase || !selectedCaseId || !progress || questions.length === 0) {
    return (
      <main className="headquarters">
        <button className="back-button" onClick={returnToHeadquarters}>
          <ArrowLeft size={16} /> ZURÜCK ZUM HEADQUARTER
        </button>
        <p>Für diesen Fall wurden keine Entscheidungsfragen gefunden.</p>
      </main>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = pendingAnswer ?? answers[currentQuestion.id]?.answer ?? "";
  const correctCount = questions.filter((question) => answers[question.id]?.isCorrect).length;

  const handleSubmit = () => {
    const option = currentQuestion.options.find((item) => item.value === selectedAnswer);
    if (!option) return;

    recordDecisionAnswer(currentQuestion.id, option.value, !!option.isCorrect);
    setPendingAnswer(null);
    const nextUnanswered = questions.findIndex(
      (question) => question.id !== currentQuestion.id && !answers[question.id]
    );
    if (nextUnanswered === -1) {
      setShowResults(true);
    } else {
      setCurrentQuestionIndex(nextUnanswered);
    }
  };

  const retryQuiz = () => {
    resetDecisionAnswers();
    setCurrentQuestionIndex(0);
    setPendingAnswer(null);
    setShowResults(false);
  };

  return (
    <motion.main
      className="headquarters decision-room"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
    >
      <button className="back-button" onClick={returnToHeadquarters}>
        <ArrowLeft size={16} /> ZURÜCK ZUM HEADQUARTER
      </button>

      <header className="evidence-heading">
        <span className="eyebrow">FALL NR. {gameCase.number} / ENTSCHEIDUNGSFRAGEN</span>
        <h1>Ermittlungsentscheidungen</h1>
        <p>Beantworte wichtige Fragen zu deinen Ermittlungen.</p>
      </header>

      <section className="decision-panel" aria-label="Entscheidungsfragen">
        {showResults ? (
          <div className="decision-feedback-container">
            <h2>Ergebnisse des Quiz</h2>
            <p className="decision-score" aria-live="polite">
              <span className="decision-score-label">Richtige Antworten</span>
              <span className="decision-score-value">{correctCount} / {questions.length}</span>
            </p>
            {questions.map((question, index) => {
              const answer = answers[question.id];
              const selected = question.options.find((option) => option.value === answer?.answer);
              const correctOptions = question.options.filter((option) => option.isCorrect);
              return (
                <article key={question.id} className={`decision-result ${answer?.isCorrect ? "correct" : "incorrect"}`}>
                  <div className="decision-result-content">
                    <h3>{index + 1}. {question.question}</h3>
                    <p><strong>Deine Antwort:</strong> {selected?.label ?? "Keine Antwort"}</p>
                    <p><strong>{answer?.isCorrect ? "Richtig" : "Leider nicht richtig"}</strong></p>
                    <p>{answer?.isCorrect ? question.correctMessage : question.incorrectMessage}</p>
                    {answer?.isCorrect && question.feedback && <p>{question.feedback}</p>}
                    {!answer?.isCorrect && question.hint && <p><strong>Hinweis:</strong> {question.hint}</p>}
                    {!answer?.isCorrect && (
                      <details className="decision-answer-reveal">
                        <summary>Antwort anzeigen</summary>
                        <p>{correctOptions.map((option) => option.label).join(", ")}</p>
                        {question.feedback && <p>{question.feedback}</p>}
                      </details>
                    )}
                  </div>
                </article>
              );
            })}
            <div className="decision-actions">
              {correctCount < questions.length && (
                <button className="decision-button decision-button--secondary" onClick={retryQuiz}>
                  Quiz wiederholen
                </button>
              )}
              <button className="decision-button decision-button--primary" onClick={returnToHeadquarters}>
                Zurück zum HEADQUARTER
              </button>
            </div>
          </div>
        ) : (
          <div className="decision-question-container">
            <p className="decision-progress-counter">Frage {currentQuestionIndex + 1} von {questions.length}</p>
            <fieldset className="decision-options">
              <legend className="decision-question">{currentQuestion.question}</legend>
              {currentQuestion.options.map((option) => (
                <label key={option.value} className={`decision-option ${selectedAnswer === option.value ? "selected" : ""}`}>
                  <input
                    type="radio"
                    name={currentQuestion.id}
                    value={option.value}
                    checked={selectedAnswer === option.value}
                    onChange={() => setPendingAnswer(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </fieldset>
            <div className="decision-actions">
              <button className="decision-button decision-button--primary" onClick={handleSubmit} disabled={!selectedAnswer}>
                {currentQuestionIndex === questions.length - 1 ? "Ergebnisse anzeigen" : "Nächste Frage"}
              </button>
            </div>
          </div>
        )}
      </section>
    </motion.main>
  );
}
