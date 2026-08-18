import express from 'express';
import { runDemoTrap, runStandardDemo } from '../controllers/demoController.js';

const router = express.Router();

router.post('/trap', runDemoTrap);
router.post('/standard', runStandardDemo);

export default router;
