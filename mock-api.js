const http = require("http");
const url = require("url");

const demoStructure = {
  entryPoints: [
    { path: "/src/main.tsx", type: "frontend" },
    { path: "/server/index.ts", type: "backend" },
  ],
  tree: {
    name: "root",
    path: "/",
    type: "folder",
    filesCount: 10,
    heat: 75,
    children: [
      {
        name: "src",
        path: "/src",
        type: "folder",
        filesCount: 8,
        heat: 80,
        children: [],
      },
      {
        name: "server",
        path: "/server",
        type: "folder",
        filesCount: 4,
        heat: 45,
        children: [],
      },
    ],
  },
};

const demoHeatmap = {
  files: [
    {
      path: "/src/App.tsx",
      name: "App.tsx",
      heat: 92,
      lines: 456,
      status: "partial",
    },
    {
      path: "/src/api/auth.ts",
      name: "auth.ts",
      heat: 88,
      lines: 312,
      status: "partial",
    },
  ],
};

const demoDeps = {
  languages: [
    { name: "TypeScript", count: 89 },
    { name: "JavaScript", count: 42 },
  ],
};

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  res.setHeader("Content-Type", "application/json");

  if (
    req.method === "GET" &&
    /^\/api\/analysis\/[^\/]+\/structure$/.test(parsed.pathname)
  ) {
    res.end(JSON.stringify({ success: true, data: demoStructure }));
    return;
  }

  if (
    req.method === "GET" &&
    /^\/api\/analysis\/[^\/]+\/heatmap$/.test(parsed.pathname)
  ) {
    res.end(JSON.stringify({ success: true, data: demoHeatmap }));
    return;
  }

  if (
    req.method === "GET" &&
    /^\/api\/analysis\/[^\/]+\/dependencies$/.test(parsed.pathname)
  ) {
    res.end(JSON.stringify({ success: true, data: demoDeps }));
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ success: false, message: "Not found" }));
});

const PORT = process.env.MOCK_API_PORT || 3001;
server.listen(PORT, () =>
  console.log(`Mock API running on http://localhost:${PORT}`),
);
