const BASE_URL = "https://your-api.com";

export async function apiRequest(endpoint: string, options?: any) {
  const res = await fetch(`${BASE_URL}${endpoint}`, options);
  return res.json();
}