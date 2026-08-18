import express from 'express';
import { getAllReels, getReelById, seedReels, generateDynamicReel } from '../controllers/reelController.js';

const router = express.Router();

router.get('/', getAllReels);
router.get('/:reelId', getReelById);
router.post('/seed', seedReels);
router.post('/dynamic', generateDynamicReel);

export default router;
