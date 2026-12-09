
import { useState } from "react";

interface UrlResultProps {
  originalUrl: string;
  shortUrl: string;
}

const UrlResult = ({ originalUrl, shortUrl }: UrlResultProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="result-card">
      <h2>Your shortened URL is ready!</h2>

      <div className="url-detail">
        <span className="detail-label">Original URL</span>
        <p className="original-url">{originalUrl}</p>
      </div>

      <div className="url-detail">
        <span className="detail-label">Short URL</span>

        <div className="short-url-group">
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {shortUrl}
          </a>

          <button
            type="button"
            className="copy-button"
            onClick={handleCopy}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      <a
        className="open-link"
        href={shortUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open shortened URL ↗
      </a>
    </div>
  );
};

export default UrlResult;
