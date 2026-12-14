import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PORTFOLIO_DATA } from "../shared/portfolio.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  app.get("/api/portfolio", (_req, res) => {
    res.json(PORTFOLIO_DATA);
  });

  if (process.env.NODE_ENV === "production") {
    // When compiled to dist-server/server/index.js, project root is two levels up
    const clientDist = path.resolve(__dirname, "../../dist");
    app.use(express.static(clientDist));

    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(clientDist, "index.html"));
    });
  }

  return app;
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectRun) {
  const port = Number(process.env.PORT ?? 3001);
  const app = createApp();
  app.listen(port, () => {
    console.log(`Portfolio API server listening on http://localhost:${port}`);
  });
}
