import { Request } from 'express';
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
    skip: (req: Request) =>
      config.NODE_ENV === 'production' && req.originalUrl === '/health',
  }
);