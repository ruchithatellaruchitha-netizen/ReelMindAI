import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, isFirebaseInitialized, inMemoryStore } from '../config/firebaseAdmin.js';
import { buildStudentInterestProfile } from '../services/interestService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const reelsFilePath = path.join(__dirname, '../sample-data/reels.json');

const getReelsMap = () => {
  try {
    const raw = fs.readFileSync(reelsFilePath, 'utf8');
    const reels = JSON.parse(raw);
    const map = {};
    reels.forEach(r => map[r.id] = r);
    return map;
  } catch (err) {
    return {};
  }
};

export const analyzeInterest = async (req, res) => {
  try {
    const studentId = req.user.uid;
    let interactions = [];

    if (isFirebaseInitialized && db) {
      const snapshot = await db.collection('interactions')
        .where('studentId', '==', studentId)
        .get();
      interactions = snapshot.docs.map(doc => doc.data());
    } else {
      interactions = inMemoryStore.interactions.filter(i => i.studentId === studentId);
    }

    const reelsMap = getReelsMap();
    const profile = buildStudentInterestProfile(interactions, reelsMap);

    if (isFirebaseInitialized && db) {
      await db.collection('interestProfiles').doc(studentId).set(profile, { merge: true });
    } else {
      inMemoryStore.interestProfiles.set(studentId, profile);
    }

    res.json({ success: true, interestProfile: profile });
  } catch (err) {
    res.status(500).json({ error: 'Failed to analyze student interest profile', details: err.message });
  }
};

export const getInterestProfile = async (req, res) => {
  try {
    const studentId = req.params.studentId || req.user.uid;

    if (isFirebaseInitialized && db) {
      const doc = await db.collection('interestProfiles').doc(studentId).get();
      if (doc.exists) {
        return res.json({ success: true, interestProfile: doc.data() });
      }
    }

    const memoryProfile = inMemoryStore.interestProfiles.get(studentId);
    if (memoryProfile) {
      return res.json({ success: true, interestProfile: memoryProfile });
    }

    // Default profile if non-existent
    const defaultProfile = buildStudentInterestProfile([], {});
    res.json({ success: true, interestProfile: defaultProfile });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch interest profile', details: err.message });
  }
};
