const LOCAL_SITE_URL = 'http://localhost:4028';

function normalizeUrl(value: string) {
  return value.replace(/\/+$/, '');
}

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return normalizeUrl(configured);

  if (process.env.VERCEL_URL) {
    return normalizeUrl(`https://${process.env.VERCEL_URL}`);
  }

  return LOCAL_SITE_URL;
}

export function absoluteUrl(path = '/') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath}`;
}

export function getRequiredServerEnv(name: string) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getRecipientEmail() {
  return process.env.RECIPIENT_EMAIL || process.env.NEXT_PUBLIC_RECIPIENT_EMAIL || '';
}
