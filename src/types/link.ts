export interface Link {
  id: string;

  originalUrl: string;

  shortUrl: string;

  clicks: number;

  createdAt: string;

  expiresAt?: string;

  expired?: boolean;
}