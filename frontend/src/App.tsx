
import { useState } from "react";
import { isAxiosError } from "axios";
import UrlForm from "./components/UrlForm";
import UrlResult from "./components/UrlResult";
import { createShortUrl } from "./services/url.service";
import "./App.css";

interface ShortUrlData {
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
}

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ShortUrlData | null>(null);
  const [error, setError] = useState("");

  const handleShortenUrl = async (originalUrl: string) => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await createShortUrl(originalUrl);

      setResult(response.data);
    } catch (error) {
      console.error("URL creation failed:", error);

      setError(
        (isAxiosError(error) && error.response?.data?.message) ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">↗</span>
          <span>Shortify</span>
        </div>

        <span className="navbar-label">Simple URL Shortener</span>
      </header>

      <main className="main-content">
        <section className="hero">
          <span className="eyebrow">SHORTEN. SHARE. TRACK.</span>

          <h1>
            Make your links
            <span> shorter and smarter.</span>
          </h1>

          <p>
            Transform long URLs into short, easy-to-share links
            in seconds.
          </p>
        </section>

        <section className="shortener-card">
          <UrlForm
            onSubmit={handleShortenUrl}
            loading={loading}
          />

          {loading && (
            <p className="loading-message">
              Generating your short URL...
            </p>
          )}

          {error && (
            <p className="error-message api-error">
              {error}
            </p>
          )}

          {result && (
            <UrlResult
              originalUrl={result.originalUrl}
              shortUrl={result.shortUrl}
            />
          )}
        </section>

        <section className="features">
          <div className="feature">
            <span>⚡</span>
            <h3>Fast</h3>
            <p>Generate short links in seconds.</p>
          </div>

          <div className="feature">
            <span>🔗</span>
            <h3>Easy to share</h3>
            <p>Share clean and compact URLs.</p>
          </div>

          <div className="feature">
            <span>🔒</span>
            <h3>Reliable</h3>
            <p>Your links are stored in PostgreSQL.</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        Built with React, Node.js and PostgreSQL
      </footer>
    </div>
  );
}

export default App;
