import express from "express";
import { PORTFOLIO_DATA } from "../shared/portfolio.js";

export function createApi() {
  const app = express();

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  app.get("/api/portfolio", (_req, res) => {
    res.json(PORTFOLIO_DATA);
  });

  return app;
}
