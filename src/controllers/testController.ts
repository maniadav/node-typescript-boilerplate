import { Request, Response } from 'express';
import { sendSuccess, sendError } from '../utils/response';
import { asyncHandler } from '../middleware/errorHandler';

export const getTest = asyncHandler(async (req: Request, res: Response) => {
  const testData = {
    message: 'GET test endpoint working',
    timestamp: new Date().toISOString(),
    query: req.query,
  };
  
  sendSuccess(res, testData, 'Test successful');
});

export const postTest = asyncHandler(async (req: Request, res: Response) => {
  const testData = {
    message: 'POST test endpoint working',
    timestamp: new Date().toISOString(),
    body: req.body,
  };
  
  sendSuccess(res, testData, 'POST test successful');
});

export const errorTest = asyncHandler(async (req: Request, res: Response) => {
  if (req.query.throw === 'true') {
    throw new Error('Test error for error handling');
  }
  
  sendError(res, 'Test error response', 400);
});