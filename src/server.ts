import 'dotenv/config';
import App from './app';
import config from './config/config';
import logger from './utils/logger';

// Handle uncaught exceptions
process.on('uncaughtException', (error: Error) => {
  logger.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

// Handle unhandled rejections
process.on('unhandledRejection', (reason: unknown) => {
  logger.error('❌ Unhandled Rejection:', reason);
  process.exit(1);
});

async function startServer(): Promise<void> {
  try {
    // Create Express app
    const app = new App();
    
    // Start server
    app.listen(config.PORT, () => {
      logger.info(`🚀 Server is running on port ${config.PORT}`);
      logger.info(`📍 Environment: ${config.NODE_ENV}`);
      logger.info(`🌐 Health check: http://localhost:${config.PORT}/health`);
      logger.info(`🔗 API endpoints: http://localhost:${config.PORT}${config.API_PREFIX}`);
      logger.info(`🧪 Test endpoints: http://localhost:${config.PORT}${config.API_PREFIX}/test`);
    });
    
    // Graceful shutdown handlers
    const gracefulShutdown = (signal: string) => {
      logger.info(`📦 Received ${signal}. Graceful shutdown initiated...`);
      
      setTimeout(() => {
        logger.info('✅ Server shutdown completed');
        process.exit(0);
      }, 1000);
    };
    
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    
  } catch (error) {
    logger.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Start the server
startServer().catch((error) => {
  logger.error('❌ Server startup error:', error);
  process.exit(1);
});