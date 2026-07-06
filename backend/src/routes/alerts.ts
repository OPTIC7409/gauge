import { Router } from 'express';
import { prisma } from '../lib/db';
import { z } from 'zod';

const router = Router();

const alertRuleSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  metricId: z.number().int(),
  condition: z.string().min(1),
  duration: z.string().default('5m'),
  severity: z.enum(['INFO', 'WARNING', 'CRITICAL']),
  annotations: z.record(z.string()).optional(),
});

// GET /v1/alerts/rules
router.get('/rules', async (_req, res) => {
  const rules = await prisma.alertRule.findMany({
    include: { metric: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json(rules);
});

// POST /v1/alerts/rules
router.post('/rules', async (req, res) => {
  try {
    const data = alertRuleSchema.parse(req.body);
    const rule = await prisma.alertRule.create({ data });
    res.status(201).json(rule);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// GET /v1/alerts
router.get('/', async (_req, res) => {
  const alerts = await prisma.alert.findMany({
    include: { rule: { include: { metric: { select: { name: true } } } } },
    orderBy: { createdAt: 'desc' },
    take: 100,
  });
  res.json(alerts);
});

// POST /v1/alerts/:id/acknowledge
router.post('/:id/acknowledge', async (req, res) => {
  const { id } = req.params;
  const { user } = req.body;

  const alert = await prisma.alert.update({
    where: { id },
    data: {
      status: 'ACKNOWLEDGED',
      acknowledgedBy: user || 'unknown',
      acknowledgedAt: new Date(),
    },
  });

  res.json(alert);
});

// TODO: wire up alert rules engine — evaluate conditions against metrics
// TODO: notification channels (webhook, slack, pagerduty)
// FIXME: rules engine should run on a cron/background worker, not inline

export default router;

// Edited 21
