import express from 'express';
import { createInteraction, getStudentInteractions } from '../controllers/interactionController.js';
import { verifyAuthToken } from '../utils/authMiddleware.js';

const router = express.Router();


router.post('/', createInteraction);
router.get('/', getStudentInteractions);

export default router;
