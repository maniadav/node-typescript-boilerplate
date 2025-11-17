import express from 'express';
import { healthCheck, readinessCheck } from '../controllers/healthController';

const router = express.Router();

// GET /health - Basic health check
router.get('/', healthCheck);

// GET /health/ready - Readiness probe  
router.get('/ready', readinessCheck);

export default router;