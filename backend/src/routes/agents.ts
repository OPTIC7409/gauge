import { Router } from 'express';
import { prisma } from '../lib/db';

const router = Router();

// GET /v1/agents
router.get('/', async (_req, res) => {
  const agents = await prisma.agent.findMany({ orderBy: { lastSeen: 'desc' } });
  res.json(agents);
});

// POST /v1/agents/register
router.post('/register', async (req, res) => {
  const { name, service, apiKeyHash, labels } = req.body;

  const agent = await prisma.agent.create({
    data: {
      name,
      service,
      apiKeyHash,
      labels: labels || {},
    },
  });

  res.status(201).json(agent);
});

// POST /v1/agents/:id/heartbeat
router.post('/:id/heartbeat', async (req, res) => {
  const { id } = req.params;
  const agent = await prisma.agent.update({
    where: { id },
    data: { lastSeen: new Date(), status: 'ACTIVE' },
  });
  res.json(agent);
});

export default router;
