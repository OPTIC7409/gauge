import { Router } from 'express';
import { prisma } from '../lib/db';
import { redis } from '../lib/redis';
import { z } from 'zod';

const router = Router();

const metricBatchSchema = z.object({
  metrics: z.array(z.object({
    name: z.string(),
    type: z.enum(['counter', 'gauge', 'histogram']),
    value: z.number(),
    labels: z.record(z.string()).optional(),
    service: z.string(),
    timestamp: z.string().datetime().optional(),
  })),
});

// POST /v1/metrics - ingest batch
router.post('/', async (req, res) => {
  try {
    const { metrics } = metricBatchSchema.parse(req.body);

    const results = await Promise.all(
      metrics.map(async (m) => {
        // upsert metric definition
        const def = await prisma.metricDefinition.upsert({
          where: { name: m.name },
          update: {},
          create: {
            name: m.name,
            type: m.type.toUpperCase() as any,
            description: null,
          },
        });

        // store metric
        const metric = await prisma.metric.create({
          data: {
            metricId: def.id,
            value: m.value,
            labels: m.labels || {},
            service: m.service,
            time: m.timestamp ? new Date(m.timestamp) : new Date(),
          },
        });

        // buffer in redis for live queries
        await redis.xadd(
          `metrics:stream:${m.service}`,
          '*',
          'name', m.name,
          'value', String(m.value),
          'labels', JSON.stringify(m.labels || {})
        );

        return metric;
      })
    );

    res.json({ ingested: results.length, metrics: results });
  } catch (err: any) {
    console.error('Ingest error:', err);
    res.status(400).json({ error: err.message || 'Invalid payload' });
  }
});

// GET /v1/metrics/names
router.get('/names', async (_req, res) => {
  const defs = await prisma.metricDefinition.findMany({
    select: { id: true, name: true, type: true, description: true },
    orderBy: { name: 'asc' },
  });
  res.json(defs);
});

// GET /v1/metrics/query - basic query
// TODO: implement PromQL-like DSL parser
// FIXME: this is a placeholder — needs real query engine
router.get('/query', async (req, res) => {
  const { name, service, from, to, limit = '100' } = req.query;

  const where: any = {};
  if (name) {
    const def = await prisma.metricDefinition.findUnique({ where: { name: String(name) } });
    if (def) where.metricId = def.id;
  }
  if (service) where.service = String(service);
  if (from || to) {
    where.time = {};
    if (from) where.time.gte = new Date(String(from));
    if (to) where.time.lte = new Date(String(to));
  }

  const metrics = await prisma.metric.findMany({
    where,
    orderBy: { time: 'desc' },
    take: Math.min(parseInt(String(limit), 10), 1000),
    include: { metric: { select: { name: true, type: true } } },
  });

  res.json({ count: metrics.length, metrics });
});

// GET /v1/metrics/cardinality/:name
router.get('/cardinality/:name', async (req, res) => {
  const def = await prisma.metricDefinition.findUnique({
    where: { name: req.params.name },
  });
  if (!def) return res.status(404).json({ error: 'Metric not found' });

  const [total, services, uniqueLabels] = await Promise.all([
    prisma.metric.count({ where: { metricId: def.id } }),
    prisma.metric.groupBy({ by: ['service'], where: { metricId: def.id } }),
    prisma.metric.findMany({
      where: { metricId: def.id },
      select: { labels: true },
      distinct: ['labels'],
      take: 1000,
    }),
  ]);

  res.json({
    metric: def.name,
    total,
    services: services.map(s => s.service),
    uniqueLabelCombinations: uniqueLabels.length,
  });
});

export default router;

// Edited 20
