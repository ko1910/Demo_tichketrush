import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import { initDb } from "./src/server/database";
import { setupRoutes } from "./src/server/routes";
import { startCronJobs } from "./src/server/cron";
import { virtualQueueMiddleware } from "./src/server/middleware";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Initialize Database (SQLite used as standalone substitute for Postgres)
  await initDb();

  // Virtual Queue Middleware (Applies to specific high-traffic routes)
  app.use("/api/tickets/lock", virtualQueueMiddleware);

  // Setup API Routes
  setupRoutes(app);

  // Start Background Cron Jobs
  startCronJobs();

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
