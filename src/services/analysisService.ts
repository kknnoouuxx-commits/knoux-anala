const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export async function fetchStructure(projectId: string) {
  const res = await fetch(`${API_BASE}/analysis/${projectId}/structure`);
  if (!res.ok) {
    throw new Error(`Failed to fetch structure: ${res.status}`);
  }
  const body = await res.json();
  return body.data;
}

export async function fetchHeatmap(projectId: string) {
  const res = await fetch(`${API_BASE}/analysis/${projectId}/heatmap`);
  if (!res.ok) throw new Error("Failed to fetch heatmap");
  const body = await res.json();
  return body.data;
}

export async function fetchDependencies(projectId: string) {
  const res = await fetch(`${API_BASE}/analysis/${projectId}/dependencies`);
  if (!res.ok) throw new Error("Failed to fetch dependencies");
  const body = await res.json();
  return body.data;
}

export default {
  fetchStructure,
  fetchHeatmap,
  fetchDependencies,
};
