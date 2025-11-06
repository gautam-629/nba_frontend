const API_BASE_URL = import.meta.env.VITE_BASE_URL

export const fetchAPI = async <T>(endpoint: string): Promise<T> => {
  const res = await fetch(`${API_BASE_URL}${endpoint}`);
  if (!res.ok) throw new Error(`Failed to fetch ${endpoint}`);
  const data = await res.json();
  return data;
};
