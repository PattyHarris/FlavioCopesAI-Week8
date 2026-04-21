const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");

export function getApiBaseUrl() {
  return configuredApiBaseUrl ?? "http://localhost:8787";
}

export function buildApiUrl(path: string) {
  return `${getApiBaseUrl()}${path}`;
}
