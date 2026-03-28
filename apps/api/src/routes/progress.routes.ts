import { Router } from 'express';
import { getMine, postSync } from '../controllers/progress.controller.js';
import { requireSupabaseUser } from '../middlewares/auth.middleware.js';

export const progressRouter = Router();

progressRouter.post('/sync', requireSupabaseUser, postSync);
progressRouter.get('/', requireSupabaseUser, getMine);
