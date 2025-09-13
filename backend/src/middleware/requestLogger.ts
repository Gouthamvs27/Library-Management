import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';

const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const { method, url, ip, body } = req;
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const { statusCode } = res;
    logger.info(`${method} ${url} ${statusCode} - ${duration}ms - IP: ${ip}`);
  });

  next();
};

export default requestLogger;
