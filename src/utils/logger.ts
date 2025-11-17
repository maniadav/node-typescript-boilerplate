import winston from 'winston';
import config from '../config/config';

// Define log levels
const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

// Define log colors for console output
const colors = {
  error: 'red',
  warn: 'yellow',
  info: 'green',
  http: 'magenta',
  debug: 'white',
};

// Tell winston that we want to link colors and levels
winston.addColors(colors);

// Define log format
const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.colorize({ all: true }),
  winston.format.printf(
    (info) => `${info.timestamp} [${info.level}]: ${info.message}${info.stack ? '\n' + info.stack : ''}`
  )
);

// Define production log format (no colors)
const productionFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

// Define which transports the logger must use
const transports: winston.transport[] = [
  // Console transport
  new winston.transports.Console({
    format: config.NODE_ENV === 'production' ? productionFormat : logFormat,
  }),
];

// Add file transports in production
if (config.NODE_ENV === 'production') {
  transports.push(
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
      format: productionFormat,
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
      format: productionFormat,
    })
  );
}

// Create the logger instance
const logger = winston.createLogger({
  level: config.LOG_LEVEL,
  levels,
  transports,
  exceptionHandlers: [
    new winston.transports.Console({
      format: config.NODE_ENV === 'production' ? productionFormat : logFormat,
    }),
  ],
  rejectionHandlers: [
    new winston.transports.Console({
      format: config.NODE_ENV === 'production' ? productionFormat : logFormat,
    }),
  ],
  exitOnError: false,
});

// Create a stream object for Morgan HTTP logging middleware
export const loggerStream = {
  write: (message: string) => {
    logger.http(message.trim());
  },
};

export default logger;