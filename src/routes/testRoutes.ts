import express from 'express';
import { getTest, postTest, errorTest } from '../controllers/testController';

const router = express.Router();

// GET /api/v1/test
router.get('/', getTest);

// POST /api/v1/test
router.post('/', postTest);

// GET /api/v1/test/error
router.get('/error', errorTest);

export default router;