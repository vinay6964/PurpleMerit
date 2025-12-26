import { NextFunction, Request, Response } from 'express';
import { app_logger } from '../config/logger';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const error_handler = (err: any, req: Request, res: Response, _next: NextFunction): void => {
  app_logger.error({ err, path: req.path }, 'unhandled_error');
  res.status(500).json({ message: 'internal_error' });
};

