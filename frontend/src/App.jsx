import { useState } from "react";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function checkBackend() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/hello");
      if (!response.ok) {
        throw new Error(`The backend returned an error (${response.status}).`);
      }

      setResult(await response.json());
    } catch (requestError) {
      setError(requestError.message || "Could not reach the backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>Netlify starter</span>
        </div>

        <p className="eyebrow">YOUR FIRST DEPLOY</p>
        <h1>A little app, ready to go.</h1>
        <p className="intro">
          A React frontend and a serverless backend, ready to deploy together
          with Netlify.
        </p>

        <div className="stack">
          <div className="stack-row">
            <span className="stack-icon react-icon" aria-hidden="true">⚛</span>
            <div>
              <strong>React frontend</strong>
              <span>Built with Vite and served by Netlify</span>
            </div>
            <span className="tag">WEB</span>
          </div>
          <div className="stack-row">
            <span className="stack-icon function-icon" aria-hidden="true">⌘</span>
            <div>
              <strong>Netlify Function</strong>
              <span>Responds to requests at <code>/api/hello</code></span>
            </div>
            <span className="tag">API</span>
          </div>
        </div>

        <button type="button" onClick={checkBackend} disabled={loading}>
          {loading ? "Checking connection…" : "Test the backend"}
          {!loading && <span aria-hidden="true">→</span>}
        </button>

        {error && <p className="feedback error" role="alert">{error}</p>}
        {result && (
          <div className="feedback success" role="status">
            <span className="online-dot" />
            <div>
              <strong>{result.message}</strong>
              <span>Connected to your Netlify backend.</span>
            </div>
          </div>
        )}

        <p className="hint">Deploy the site and function together to try it live.</p>
      </section>
      <footer>Made to make your first Netlify deploy simple.</footer>
    </main>
  );
}
