export const API = process.env.NEXT_PUBLIC_API_URL;

// public data
export async function getData(path) {
  const res = await fetch(`${API}${path}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Could not load data");
  return res.json();
}