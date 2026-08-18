import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, isFirebaseInitialized, inMemoryStore } from '../config/firebaseAdmin.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const reelsFilePath = path.join(__dirname, '../sample-data/reels.json');

const getSampleReels = () => {
  try {
    const raw = fs.readFileSync(reelsFilePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading reels sample data:', err.message);
    return [];
  }
};

export const getAllReels = async (req, res) => {
  try {
    if (isFirebaseInitialized && db) {
      const snapshot = await db.collection('reels').get();
      if (!snapshot.empty) {
        const reels = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return res.json({ success: true, reels });
      }
    }
    // Combine base catalog + dynamic generated reels in memory
    const baseReels = getSampleReels();
    const dynamicReels = inMemoryStore.dynamicReels || [];
    res.json({ success: true, reels: [...baseReels, ...dynamicReels], source: 'local' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reels', details: err.message });
  }
};

export const getReelById = async (req, res) => {
  try {
    const { reelId } = req.params;
    if (isFirebaseInitialized && db) {
      const doc = await db.collection('reels').doc(reelId).get();
      if (doc.exists) {
        return res.json({ success: true, reel: { id: doc.id, ...doc.data() } });
      }
    }
    const sampleReels = [...getSampleReels(), ...(inMemoryStore.dynamicReels || [])];
    const reel = sampleReels.find(r => r.id === reelId);
    if (reel) {
      return res.json({ success: true, reel });
    }
    res.status(404).json({ error: 'Reel not found' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reel', details: err.message });
  }
};

export const seedReels = async (req, res) => {
  try {
    const sampleReels = getSampleReels();
    if (isFirebaseInitialized && db) {
      const batch = db.batch();
      sampleReels.forEach(reel => {
        const ref = db.collection('reels').doc(reel.id);
        batch.set(ref, reel, { merge: true });
      });
      await batch.commit();
      return res.json({ success: true, message: `Successfully seeded ${sampleReels.length} reels into Firestore.` });
    }
    
    // In-memory store seed
    inMemoryStore.reels = sampleReels;
    res.json({ success: true, message: `Seeded ${sampleReels.length} reels into memory.`, source: 'in-memory' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to seed reels', details: err.message });
  }
};

/**
 * Generate Dynamic Tech Reel On-the-Fly
 */
export const generateDynamicReel = async (req, res) => {
  try {
    const { topic, category, difficulty } = req.body;
    const targetTopic = topic || 'Docker & Microservices';
    const targetCategory = category || 'DevOps';

    const thumbnails = [
      'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=500&q=80',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&q=80'
    ];

    const randomThumb = thumbnails[Math.floor(Math.random() * thumbnails.length)];

    const dynamicReel = {
      id: `reel-dyn-${Date.now()}`,
      title: `Understanding ${targetTopic}: Quick Engineering Guide`,
      description: `Dynamic breakdown of ${targetTopic} for modern developers. Key architecture concepts and implementation strategies.`,
      creator: `@dyn_creator_${Math.floor(Math.random() * 90 + 10)}`,
      category: targetCategory,
      topics: [targetCategory, targetTopic, 'Software Engineering'],
      contentType: 'Dynamic Tutorial',
      difficulty: difficulty || 'Intermediate',
      educationalValue: 9,
      careerRelevance: 9,
      entertainmentValue: 7,
      hypeScore: 1,
      qualityScore: 9,
      duration: Math.floor(Math.random() * 30 + 30),
      thumbnail: randomThumb,
      tags: [targetCategory.toLowerCase(), 'dynamic', 'tech'],
      createdAt: new Date().toISOString()
    };

    if (!inMemoryStore.dynamicReels) inMemoryStore.dynamicReels = [];
    inMemoryStore.dynamicReels.push(dynamicReel);

    if (isFirebaseInitialized && db) {
      await db.collection('reels').doc(dynamicReel.id).set(dynamicReel);
    }

    res.json({ success: true, message: 'Dynamic Reel created successfully', reel: dynamicReel });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate dynamic reel', details: err.message });
  }
};
