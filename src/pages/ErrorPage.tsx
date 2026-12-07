export default function ErrorPage() {
  return (
    <div
      style={{
        padding: '2rem',
        textAlign: 'center',
        fontFamily: 'system-ui, sans-serif',
        color: '#333',
        backgroundColor: '#f5f5f5',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <h1 style={{ color: '#d32f2f', marginBottom: '1rem' }}>
        Page Not Found
      </h1>
      <p style={{ marginBottom: '1.5rem', color: '#666', maxWidth: '600px' }}>
        Upps ... das ist wohl etwas schief gelaufen. Diese Seite existiert nicht.
      </p>
      <button
        onClick={() => window.history.back()}
        style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: '#1976d2',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: 'bold',
        }}
      >
        Zurück
      </button>
    </div>
  );
}
