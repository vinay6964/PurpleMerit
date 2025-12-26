import { Router } from 'express';
import { app_data_source } from '../config/data_source';
import { redis_client } from '../config/redis';

const router = Router();

router.get('/health', async (_req, res) => {
  const db_ready = app_data_source.isInitialized;
  const redis_ready = redis_client.status === 'ready';
  res.json({ status: 'ok', db_ready, redis_ready });
});

export default router;

