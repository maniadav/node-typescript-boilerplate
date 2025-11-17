import 'dotenv/config';
import App from './app';
import config from './config/config';
import logger from './utils/logger';

process.on('uncaughtException', (error: Error) => {
  logger.error('Uncaught exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason: unknown) => {
  logger.error('Unhandled rejection:', reason);
  process.exit(1);
});

async function startServer(): Promise<void> {
  try {
    const app = new App();
    
    app.listen(config.PORT, () => {
      logger.info(`Server is running on port ${config.PORT}`);
      logger.info(`Environment: ${config.NODE_ENV}`);
      logger.info(`Health check: http://localhost:${config.PORT}/health`);
      logger.info(`API endpoints: http://localhost:${config.PORT}${config.API_PREFIX}`);
      logger.info(`Test endpoints: http://localhost:${config.PORT}${config.API_PREFIX}/test`);
    });
    
    const gracefulShutdown = (signal: string) => {
      logger.info(`Received ${signal}. Graceful shutdown initiated.`);
      
      setTimeout(() => {
        logger.info('Server shutdown completed.');
        process.exit(0);
      }, 1000);
    };
    
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer().catch((error) => {
  logger.error('Server startup error:', error);
  process.exit(1);
});