function App() {
  return (
    <main className="page-shell">
      <section className="container" style={{ padding: "80px 0" }}>
        <div className="glass-card" style={{ padding: "60px", textAlign: "center" }}>
          <h1 style={{ fontSize: "64px", lineHeight: "1", marginBottom: "20px" }}>
            ExamMate <span className="gradient-text">AI</span>
          </h1>

          <p style={{ color: "var(--text-muted)", fontSize: "20px", maxWidth: "720px", margin: "0 auto 32px" }}>
            Your Personal AI Learning OS — generate study plans, notes, mock tests,
            flashcards, and exam packs in minutes.
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <button className="primary-btn">Generate Study Plan</button>
            <a className="secondary-btn" href="#demo">View Demo</a>
          </div>

          <div className="float" style={{
            margin: "55px auto 0",
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            background: "radial-gradient(circle at 30% 30%, #ffffff, #06b6d4, #7c3aed, #070816)",
            boxShadow: "0 0 100px rgba(6, 182, 212, 0.45)"
          }} />
        </div>
      </section>
    </main>
  );
}

export default App;
