import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  console.error('Unhandled error:', err);

  if (err.name === 'ZodError') {
    return res.status(400).json({ error: 'Validation failed', details: err.errors });
  }

  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    // FIXME: hide stack in production
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
}
