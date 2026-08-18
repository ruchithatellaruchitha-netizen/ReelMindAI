import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, isFirebaseInitialized, inMemoryStore } from '../config/firebaseAdmin.js';
import { buildStudentInterestProfile } from '../services/interestService.js';
import { generateRecommendation } from '../services/recommendationService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const reelsFilePath = path.join(__dirname, '../sample-data/reels.json');

const getAllSampleReels = () => {
  try {
    const raw = fs.readFileSync(reelsFilePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
};

export const createRecommendation = async (req, res) => {
  try {
    const studentId = req.user.uid;
    let interactions = [];
    let availableReels = [];

    // Fetch user interactions
    if (isFirebaseInitialized && db) {
      const snap = await db.collection('interactions')
        .where('studentId', '==', studentId)
        .get();
      interactions = snap.docs.map(d => d.data());

      const reelsSnap = await db.collection('reels').get();
      if (!reelsSnap.empty) {
        availableReels = reelsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      } else {
        availableReels = getAllSampleReels();
      }
    } else {
      interactions = inMemoryStore.interactions.filter(i => i.studentId === studentId);
      availableReels = inMemoryStore.reels?.length ? inMemoryStore.reels : getAllSampleReels();
    }

    const reelsMap = {};
    availableReels.forEach(r => reelsMap[r.id] = r);
    const interestProfile = buildStudentInterestProfile(interactions, reelsMap);

    const recommendation = await generateRecommendation({
      studentId,
      interactions,
      availableReels,
      interestProfile
    });

    if (isFirebaseInitialized && db) {
      await db.collection('recommendations').doc(recommendation.id).set(recommendation);
    } else {
      inMemoryStore.recommendations.set(recommendation.id, recommendation);
    }

    res.json({ success: true, recommendation });
  } catch (err) {
    console.error('Error generating recommendation:', err);
    res.status(500).json({ error: 'Failed to generate recommendation', details: err.message });
  }
};

export const getStudentRecommendations = async (req, res) => {
  try {
    const studentId = req.params.studentId || req.user.uid;

    if (isFirebaseInitialized && db) {
      const snapshot = await db.collection('recommendations')
        .where('studentId', '==', studentId)
        .orderBy('createdAt', 'desc')
        .get();

      const recommendations = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      return res.json({ success: true, recommendations });
    }

    const memoryRecs = Array.from(inMemoryStore.recommendations.values())
      .filter(r => r.studentId === studentId);

    res.json({ success: true, recommendations: memoryRecs });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch recommendations', details: err.message });
  }
};
