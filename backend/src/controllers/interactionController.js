import { db, isFirebaseInitialized, inMemoryStore } from '../config/firebaseAdmin.js';

export const createInteraction = async (req, res) => {
  try {
    // If auth middleware provided a user, use it; otherwise assign a demo student ID for public usage.
    const studentId = req.user?.uid || 'demo-student';
    const { reelId, reelTitle, reelCategory, action, watchPercentage, watchDuration, liked, shared, saved, rewatched } = req.body;

    if (!reelId) {
      return res.status(400).json({ error: 'reelId is required' });
    }

    const interactionData = {
      studentId,
      reelId,
      reelTitle: reelTitle || 'Reel Video',
      reelCategory: reelCategory || 'Technology',
      action: action || 'viewed',
      watchPercentage: watchPercentage !== undefined ? watchPercentage : 80,
      watchDuration: watchDuration || 30,
      liked: !!liked,
      shared: !!shared,
      saved: !!saved,
      rewatched: !!rewatched,
      timestamp: new Date().toISOString()
    };

    if (isFirebaseInitialized && db) {
      const docRef = await db.collection('interactions').add(interactionData);
      return res.json({ success: true, interactionId: docRef.id, interaction: interactionData });
    }

    // In-memory fallback
    interactionData.id = `int-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    inMemoryStore.interactions.push(interactionData);

    res.json({ success: true, interactionId: interactionData.id, interaction: interactionData, source: 'in-memory' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to record interaction', details: err.message });
  }
};

export const getStudentInteractions = async (req, res) => {
  try {
    // If auth middleware set a user, filter by that student; otherwise return all interactions (public view)
    const studentId = req.user?.uid || null;

    if (isFirebaseInitialized && db) {
      let query = db.collection('interactions');
      if (studentId) {
        query = query.where('studentId', '==', studentId);
      }
      query = query.orderBy('timestamp', 'desc');
      const snapshot = await query.get();
      const interactions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      return res.json({ success: true, interactions });
    }

    // In-memory store
    const interactions = inMemoryStore.interactions || [];
    const filtered = studentId ? interactions.filter(i => i.studentId === studentId) : interactions;
    res.json({ success: true, interactions: filtered, source: 'in-memory' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch interactions', details: err.message });
  }
};
