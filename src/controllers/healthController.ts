import { Request, Response } from 'express';
import { sendSuccess } from '../utils/response';
import { asyncHandler } from '../middleware/errorHandler';

export const healthCheck = asyncHandler(async (req: Request, res: Response) => {
  const healthData = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: Math.round(process.uptime()),
  };
  
  sendSuccess(res, healthData, 'Health check completed');
});

export const readinessCheck = asyncHandler(async (req: Request, res: Response) => {
  const response = {
    ready: true,
    timestamp: new Date().toISOString(),
  };
  
  sendSuccess(res, response, 'Service is ready');
});