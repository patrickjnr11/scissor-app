import { QRCodeSVG } from "qrcode.react";

import type { Link as LinkType } from "../types/link";

interface Props {
  link: LinkType;

  onDelete: (id: string) => void;
}

function LinkCard({ link, onDelete }: Props) {
  const copyLink = async () => {
    await navigator.clipboard.writeText(link.shortUrl);

    alert("Link copied!");
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        marginTop: "20px",
        borderRadius: "10px",
      }}
    >
      <p>
        <strong>Original:</strong> {link.originalUrl}
      </p>

      <p>
        <strong>Short:</strong> {link.shortUrl}
      </p>

      <p>
        <strong>Clicks:</strong> {link.clicks}
      </p>

      {link.expiresAt && (
        <p>
          <strong>Expires:</strong>{" "}
          {new Date(link.expiresAt).toLocaleDateString()}
        </p>
      )}

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "10px",
        }}
      >
        <button
          onClick={copyLink}
          style={{
            padding: "8px",
          }}
        >
          Copy Link
        </button>

        <button
          onClick={() => onDelete(link.id)}
          style={{
            padding: "8px",
          }}
        >
          Delete
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <QRCodeSVG
          value={link.shortUrl}
          size={140}
        />
      </div>
    </div>
  );
}

export default LinkCard;