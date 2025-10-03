/**
 * Node modules
 */
import { Router } from 'express';

/**
 * Custom modules
 */
import { login } from '../controllers/login.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    name: 'cbt-api',
    status: 'ok',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

router.post('/login', login);

export { router };