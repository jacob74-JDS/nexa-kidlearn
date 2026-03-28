import express from 'express';
import cors from 'cors';
import { healthRouter } from './routes/health.routes.js';
import { progressRouter } from './routes/progress.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  app.use(healthRouter);
  app.use('/api/progress', progressRouter);

  app.use(errorMiddleware);
  return app;
}
