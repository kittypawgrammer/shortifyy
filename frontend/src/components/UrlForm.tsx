
import { useState, type FormEvent } from "react";

interface UrlFormProps {
  onSubmit: (url: string) => void;
  loading: boolean;
}

const UrlForm = ({ onSubmit, loading }: UrlFormProps) => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedUrl = originalUrl.trim();

    if (!trimmedUrl) {
      setError("Please enter a URL");
      return;
    }

    try {
      const parsedUrl = new URL(trimmedUrl);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        setError("Only HTTP and HTTPS URLs are supported");
        return;
      }
    } catch {
      setError("Please enter a valid URL, including https://");
      return;
    }

    setError("");
    onSubmit(trimmedUrl);
  };

  return (
    <form className="url-form" onSubmit={handleSubmit}>
      <label htmlFor="originalUrl">Enter your long URL</label>

      <div className="input-group">
        <input
          id="originalUrl"
          type="url"
          placeholder="https://example.com/your/long/url"
          value={originalUrl}
          onChange={(event) => {
            setOriginalUrl(event.target.value);
            setError("");
          }}
          disabled={loading}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Shorten URL"}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}
    </form>
  );
};

export default UrlForm;
