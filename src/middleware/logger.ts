import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import { loggerStream } from '../utils/logger';
import config from '../config/config';

// Morgan format for development
const developmentFormat = ':method :url :status :res[content-length] - :response-time ms';

// Morgan format for production
const productionFormat = ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent"';

// Create morgan middleware based on environment
export const httpLogger = morgan(
  config.NODE_ENV === 'production' ? productionFormat : developmentFormat,
  {
    stream: loggerStream,
    skip: (req: Request) => {
      // Skip logging for health check endpoints in production
      if (config.NODE_ENV === 'production' && req.originalUrl === '/health') {
        return true;
      }
      return false;
    },
  }
);

// Request logging middleware for debugging
export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  if (config.NODE_ENV === 'development') {
    console.log(`📍 ${req.method} ${req.originalUrl}`, {
      query: req.query,
      body: req.body,
      params: req.params,
    });
  }
  next();
};

// Response time middleware
export const responseTime = (req: Request, res: Response, next: NextFunction): void => {
  const startTime = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    res.set('X-Response-Time', `${duration}ms`);
  });
  
  next();
};