import type { Link } from "../types/link";

export const mockLinks: Link[] = [
  {
    id: "1",
    originalUrl: "https://google.com",
    shortUrl: "https://scissor.ly/abc123",
    clicks: 24,
    createdAt: "2026-05-24",
  },

  {
    id: "2",
    originalUrl: "https://youtube.com",
    shortUrl: "https://scissor.ly/xyz456",
    clicks: 11,
    createdAt: "2026-05-24",
  },

  {
    id: "3",
    originalUrl: "https://github.com",
    shortUrl: "https://scissor.ly/pqr789",
    clicks: 39,
    createdAt: "2026-05-24",
  },
];