import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import config from './config/config';
import { httpLogger } from './middleware/logger';
import { rateLimiter } from './middleware/rateLimiter';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

// Import routes
import healthRoutes from './routes/healthRoutes';

class App {
  public app: Application;

  constructor() {
    this.app = express();
    this.initializeMiddleware();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddleware(): void {
    // Security middleware
    this.app.use(
      helmet({
        crossOriginEmbedderPolicy: false,
      })
    );

    // CORS middleware
    this.app.use(
      cors({
        origin: config.CORS_ORIGIN.split(',').map(origin => origin.trim()),
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
      })
    );

    // Compression middleware
    this.app.use(compression());

    // Body parsing middleware
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Logging middleware
    this.app.use(httpLogger);

    // Rate limiting middleware
    this.app.use(rateLimiter);
  }

  private initializeRoutes(): void {
    // Health check route (accessible at /health for monitoring tools)
    this.app.use('/health', healthRoutes);
    
    // API routes with prefix
    const apiRouter = express.Router();
    apiRouter.use('/health', healthRoutes);
    
    // Mount API router
    this.app.use(config.API_PREFIX, apiRouter);

    // Root endpoint
    this.app.get('/', (req: Request, res: Response) => {
      res.json({
        success: true,
        message: 'Node.js Backend API',
        version: process.env.npm_package_version || '1.0.0',
        environment: config.NODE_ENV,
      });
    });
  }

  private initializeErrorHandling(): void {
    // 404 handler
    this.app.use(notFoundHandler);

    // Global error handler
    this.app.use(errorHandler);
  }

  public listen(port: number, callback?: () => void): void {
    this.app.listen(port, callback);
  }
}

export default App;
