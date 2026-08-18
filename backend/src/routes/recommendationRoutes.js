import express from 'express';
import { createRecommendation, getStudentRecommendations } from '../controllers/recommendationController.js';
import { verifyAuthToken } from '../utils/authMiddleware.js';

const router = express.Router();

router.post('/recommend', verifyAuthToken, createRecommendation);
router.get('/recommendations/:studentId', verifyAuthToken, getStudentRecommendations);

export default router;
