import { useProgressStore } from "../stores/progressStore";

export default function SettingsPage() {
  const resetProgress = useProgressStore((s) => s.resetProgress);

  const handleResetProgress = () => {
    if (
      window.confirm(
        "Möchtest du wirklich den gesamten Lernfortschritt zurücksetzen? Dieser Vorgang kann nicht rückgängig gemacht werden."
      )
    ) {
      resetProgress();
      alert("Progress has been reset!");
    }
  };

  return (
    <div className="learning-page learning-page--settings">
      <header className="learning-page-header">
        <h1>Einstellungen</h1>
        <p>Lerneinstellungen verwalten</p>
      </header>

      <main className="learning-page-content">
        <section className="mfe-academy-settings-section">
          <h2>App Benachrichtigungen</h2>
          <div className="mfe-academy-settings-option">
            <label>
              <input type="checkbox" defaultChecked />
              Benachrichtigungen erlauben
            </label>
          </div>
        </section>

        <section className="mfe-academy-settings-section">
          <h2>Data & Privacy</h2>
          <div className="mfe-academy-settings-option">
            <label>
              <input type="checkbox" defaultChecked />
              Erfassung von Lernmustern zulassen
            </label>
          </div>
        </section>

        <section className="mfe-academy-settings-section mfe-academy-danger-zone">
          <h2>Danger Zone</h2>
          <p>Diese Aktionen können nicht rückgängig gemacht werden.</p>
          <button
            className="mfe-academy-btn mfe-academy-btn--danger"
            onClick={handleResetProgress}
          >
            Alle Fortschritte zurücksetzen
          </button>
        </section>
      </main>
    </div>
  );
}
