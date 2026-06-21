import { Router } from 'express';
import { prisma } from '../lib/db';
import { redis } from '../lib/redis';

const router = Router();

// GET /health
router.get('/health', async (_req, res) => {
  const checks: any = {};

  // DB check
  try {
    await prisma.$queryRaw`SELECT 1`;
    checks.database = 'ok';
  } catch (e) {
    checks.database = 'fail';
  }

  // Redis check
  try {
    await redis.ping();
    checks.redis = 'ok';
  } catch (e) {
    checks.redis = 'fail';
  }

  const allOk = Object.values(checks).every(v => v === 'ok');
  res.status(allOk ? 200 : 503).json({
    status: allOk ? 'healthy' : 'unhealthy',
    checks,
    version: process.env.npm_package_version || '0.1.0',
  });
});

export default router;
