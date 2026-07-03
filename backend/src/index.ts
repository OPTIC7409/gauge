import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { createServer } from 'http';
import { Server } from 'socket.io';

import metricsRoutes from './routes/metrics';
import alertsRoutes from './routes/alerts';
import agentsRoutes from './routes/agents';
import healthRoutes from './routes/health';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: process.env.FRONTEND_URL || '*' },
});

const PORT = process.env.PORT || 4000;

// security middleware
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(morgan('combined'));

// rate limiting
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// body parsing
app.use(express.json({ limit: '1mb' }));

// routes
app.use('/v1/metrics', metricsRoutes);
app.use('/v1/alerts', alertsRoutes);
app.use('/v1/agents', agentsRoutes);
app.use('/health', healthRoutes);

// root
app.get('/', (_req, res) => {
  res.json({
    name: 'gauge-api',
    version: '0.1.0',
    status: 'running',
    // TODO: add OpenAPI spec endpoint
    docs: 'https://github.com/OPTIC7409/gauge#api',
  });
});

// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// error handler
app.use(errorHandler);

// socket.io for real-time metrics
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('subscribe:service', (service: string) => {
    socket.join(`service:${service}`);
    console.log(`Socket ${socket.id} subscribed to ${service}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// TODO: broadcast new metrics to subscribed sockets
// TODO: implement presence / room management for live dashboards
// FIXME: socket auth is missing — anyone can connect right now

httpServer.listen(PORT, () => {
  console.log(`Gauge API listening on port ${PORT}`);
});

export { io };

// Edited 19
