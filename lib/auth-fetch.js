import { authClient } from "@/lib/auth-client";
import { API } from "@/lib/api";

// JWT সহ request (শুধু browser থেকে)
export async function authFetch(path, method = "GET", body) {
  const { data } = await authClient.token();
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${data?.token}` },
    body: body && JSON.stringify(body),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Request failed");
  return result;
}