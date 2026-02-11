const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// Mock data for demo
const mockStructure = {
  name: "Demo Project",
  path: "/",
  type: "folder",
  filesCount: 156,
  heat: 45,
  entryPoints: [
    { path: "/src/App.tsx", type: "frontend" },
    { path: "/src/main.tsx", type: "frontend" },
    { path: "/server/index.ts", type: "backend" },
  ],
  tree: {
    name: "/",
    path: "/",
    type: "folder",
    children: [
      {
        name: "src",
        path: "/src",
        type: "folder",
        children: [
          { name: "App.tsx", path: "/src/App.tsx", type: "file" },
          { name: "main.tsx", path: "/src/main.tsx", type: "file" },
        ],
      },
      {
        name: "server",
        path: "/server",
        type: "folder",
        children: [
          { name: "index.ts", path: "/server/index.ts", type: "file" },
        ],
      },
    ],
  },
};

const mockHeatmap = {
  folders: [
    { path: "/src", name: "src", heat: 75, filesCount: 89 },
    { path: "/server", name: "server", heat: 45, filesCount: 42 },
  ],
  files: [
    { path: "/src/App.tsx", name: "App.tsx", heat: 92, lines: 456 },
    { path: "/src/api/auth.ts", name: "auth.ts", heat: 88, lines: 234 },
  ],
};

const mockDependencies = {
  languages: [
    { name: "TypeScript", count: 89, percentage: 45, color: "#3178C6" },
    { name: "JavaScript", count: 42, percentage: 21, color: "#F7DF1E" },
  ],
  dependencies: [
    { name: "react", currentVersion: "18.2.0", latestVersion: "18.3.1", status: "outdated" },
  ],
};

export async function fetchStructure(projectId: string) {
  try {
    const res = await fetch(`${API_BASE}/analysis/${projectId}/structure`);
    if (!res.ok) throw new Error();
    const body = await res.json();
    return body.data;
  } catch {
    return mockStructure;
  }
}

export async function fetchHeatmap(projectId: string) {
  try {
    const res = await fetch(`${API_BASE}/analysis/${projectId}/heatmap`);
    if (!res.ok) throw new Error();
    const body = await res.json();
    return body.data;
  } catch {
    return mockHeatmap;
  }
}

export async function fetchDependencies(projectId: string) {
  try {
    const res = await fetch(`${API_BASE}/analysis/${projectId}/dependencies`);
    if (!res.ok) throw new Error();
    const body = await res.json();
    return body.data;
  } catch {
    return mockDependencies;
  }
}