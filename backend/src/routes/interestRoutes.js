import express from 'express';
import { analyzeInterest, getInterestProfile } from '../controllers/interestController.js';
import { verifyAuthToken } from '../utils/authMiddleware.js';

const router = express.Router();

router.post('/analyze-interest', verifyAuthToken, analyzeInterest);
router.get('/interests/:studentId', verifyAuthToken, getInterestProfile);

export default router;
