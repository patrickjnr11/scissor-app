import { useEffect, useState } from "react";

import LinkCard from "./LinkCard";

import type { Link } from "../types/link";

function ShortenForm() {
  console.log("ShortenForm Loaded");

  const [url, setUrl] = useState("");

  const [customSlug, setCustomSlug] =
    useState("");

  const [expiryDays, setExpiryDays] =
    useState("");

  const [links, setLinks] = useState<Link[]>(
    () => {
      const savedLinks =
        localStorage.getItem(
          "scissor-links"
        );

      return savedLinks
        ? JSON.parse(savedLinks)
        : [];
    }
  );

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    localStorage.setItem(
      "scissor-links",
      JSON.stringify(links)
    );
  }, [links]);

  const generateShortUrl = () => {
    if (customSlug.trim()) {
      return `https://scissor.ly/${customSlug}`;
    }

    const random = Math.random()
      .toString(36)
      .substring(2, 8);

    return `https://scissor.ly/${random}`;
  };

  const shortenUrl = async () => {
    setError("");

    if (!url) {
      setError("Please enter a URL");

      return;
    }

    setLoading(true);

    await new Promise((resolve) =>
      setTimeout(resolve, 1000)
    );

    const expiryDate = expiryDays
      ? new Date(
          Date.now() +
            Number(expiryDays) *
              24 *
              60 *
              60 *
              1000
        ).toISOString()
      : undefined;

    const newLink: Link = {
      id: crypto.randomUUID(),

      originalUrl: url,

      shortUrl: generateShortUrl(),

      clicks: 0,

      createdAt: new Date().toISOString(),

      expiresAt: expiryDate,

      expired: false,
    };

    setLinks((prevLinks) => [
      newLink,
      ...prevLinks,
    ]);

    setLoading(false);

    setUrl("");

    setCustomSlug("");

    setExpiryDays("");
  };

  const deleteLink = (id: string) => {
    const filteredLinks = links.filter(
      (link) => link.id !== id
    );

    setLinks(filteredLinks);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) =>
          setUrl(e.target.value)
        }
        className="input"
      />

      <input
        type="text"
        placeholder="Custom slug (optional)"
        value={customSlug}
        onChange={(e) =>
          setCustomSlug(e.target.value)
        }
        className="input"
      />

      <input
        type="number"
        placeholder="Expiry in days (optional)"
        value={expiryDays}
        onChange={(e) =>
          setExpiryDays(e.target.value)
        }
        className="input"
      />

      <button
        onClick={shortenUrl}
        disabled={loading}
        className="button"
      >
        {loading
          ? "Shortening..."
          : "Shorten"}
      </button>

      {error && (
        <p
          style={{
            color: "red",
            marginTop: "10px",
          }}
        >
          {error}
        </p>
      )}

      {links.map((link) => (
        <LinkCard
          key={link.id}
          link={link}
          onDelete={deleteLink}
        />
      ))}
    </div>
  );
}

export default ShortenForm;